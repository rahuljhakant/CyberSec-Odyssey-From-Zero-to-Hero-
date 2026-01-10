"""Tool execution routes"""

from fastapi import APIRouter, HTTPException, BackgroundTasks
from pydantic import BaseModel
from typing import Optional, List
import subprocess
import os
import json
import sys

router = APIRouter()

class ToolExecutionRequest(BaseModel):
    tool_name: str
    target: str
    parameters: dict = {}
    tool_type: str  # network, web, recon, etc.

class ToolExecutionResponse(BaseModel):
    execution_id: str
    status: str
    output: Optional[str] = None
    error: Optional[str] = None

# Store execution results (in production, use Redis or database)
execution_results = {}

@router.post("/execute", response_model=ToolExecutionResponse)
async def execute_tool(request: ToolExecutionRequest, background_tasks: BackgroundTasks):
    """
    Execute a security tool
    WARNING: Only use in isolated lab environments
    """
    execution_id = f"exec_{os.urandom(8).hex()}"
    
    # Security check - only allow execution in lab environments
    # In production, add additional checks and authentication
    
    try:
        # Get tool path based on tool name
        tool_path = get_tool_path(request.tool_name, request.tool_type)
        
        if not tool_path or not os.path.exists(tool_path):
            raise HTTPException(status_code=404, detail=f"Tool {request.tool_name} not found")
        
        # Build command
        cmd = build_command(tool_path, request.target, request.parameters)
        
        # Execute in background
        execution_results[execution_id] = {
            "status": "running",
            "output": "",
            "error": ""
        }
        
        background_tasks.add_task(run_tool, execution_id, cmd, request.tool_name)
        
        return ToolExecutionResponse(
            execution_id=execution_id,
            status="running",
            output="Tool execution started. Use /tools/status/{execution_id} to check status."
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/status/{execution_id}")
async def get_execution_status(execution_id: str):
    """Get execution status"""
    if execution_id not in execution_results:
        raise HTTPException(status_code=404, detail="Execution not found")
    
    return execution_results[execution_id]

@router.get("/list")
async def list_tools():
    """List all available tools"""
    tools = {
        "network": [
            {
                "name": "Network Scanner",
                "id": "network-scanner",
                "description": "Scan for open ports on target",
                "parameters": {
                    "ports": {"type": "string", "default": "1-1024", "description": "Port range"},
                    "threads": {"type": "number", "default": 100, "description": "Number of threads"},
                    "timeout": {"type": "number", "default": 1.0, "description": "Timeout in seconds"}
                }
            },
            {
                "name": "Packet Sniffer",
                "id": "packet-sniffer",
                "description": "Capture and analyze network packets",
                "parameters": {
                    "interface": {"type": "string", "default": "", "description": "Network interface"},
                    "filter": {"type": "string", "default": "", "description": "BPF filter"},
                    "count": {"type": "number", "default": 0, "description": "Number of packets (0 = unlimited)"}
                }
            }
        ],
        "web": [
            {
                "name": "SQL Injection Tester",
                "id": "sqli-tester",
                "description": "Test for SQL injection vulnerabilities",
                "parameters": {
                    "url": {"type": "string", "default": "", "description": "Target URL"},
                    "timeout": {"type": "number", "default": 10, "description": "Request timeout"}
                }
            },
            {
                "name": "XSS Payload Generator",
                "id": "xss-generator",
                "description": "Generate XSS payloads",
                "parameters": {
                    "format": {"type": "string", "default": "txt", "description": "Output format (txt/json/both)"}
                }
            },
            {
                "name": "Subdomain Enumerator",
                "id": "subdomain-enumerator",
                "description": "Enumerate subdomains",
                "parameters": {
                    "wordlist": {"type": "string", "default": "", "description": "Wordlist file path"},
                    "threads": {"type": "number", "default": 50, "description": "Number of threads"}
                }
            }
        ],
        "recon": [
            {
                "name": "Automated Recon",
                "id": "automated-recon",
                "description": "Perform comprehensive reconnaissance",
                "parameters": {
                    "domain": {"type": "string", "default": "", "description": "Target domain"},
                    "output": {"type": "string", "default": "", "description": "Output directory"}
                }
            }
        ],
        "active_directory": [
            {
                "name": "AD Enumeration",
                "id": "ad-enumeration",
                "description": "Enumerate Active Directory (PowerShell)",
                "parameters": {}
            }
        ]
    }
    
    return tools

def get_tool_path(tool_name: str, tool_type: str) -> Optional[str]:
    """Get the path to a tool script"""
    base_dir = os.path.dirname(os.path.dirname(os.path.dirname(__file__)))
    base_dir = os.path.dirname(os.path.dirname(base_dir))  # Go up to project root
    
    tool_paths = {
        "network-scanner": os.path.join(base_dir, "phase1-foundation/week5-12-networking-python/network-scanner/threaded-scanner.py"),
        "packet-sniffer": os.path.join(base_dir, "phase1-foundation/week5-12-networking-python/packet-sniffer/sniffer.py"),
        "sqli-tester": os.path.join(base_dir, "phase2-attackers-toolkit/month7-9-web-security/sql-injection/sqli-tester.py"),
        "xss-generator": os.path.join(base_dir, "phase2-attackers-toolkit/month7-9-web-security/xss/xss-generator.py"),
        "subdomain-enumerator": os.path.join(base_dir, "phase1-foundation/week13-24-web-recon/recon-tools/subdomain-enumerator.py"),
        "automated-recon": os.path.join(base_dir, "phase1-foundation/week13-24-web-recon/recon-tools/automated-recon.py"),
    }
    
    return tool_paths.get(tool_name)

def build_command(tool_path: str, target: str, parameters: dict) -> List[str]:
    """Build command to execute tool"""
    cmd = [sys.executable, tool_path]
    
    # Special handling for tools that don't need target as first arg
    tool_name = os.path.basename(tool_path)
    
    # XSS generator doesn't take target, only parameters
    if 'xss-generator' in tool_path:
        # XSS generator: python xss-generator.py -f json -o output.txt
        for key, value in parameters.items():
            if value and value != '':
                if key == 'format':
                    cmd.extend([f"-f", str(value)])
                elif key == 'output' or key == 'o':
                    cmd.extend([f"-o", str(value)])
    elif 'sqli-tester' in tool_path:
        # SQLi tester: target is the URL parameter
        if target:
            cmd.append(target)
        # Add timeout if provided
        if parameters.get('timeout'):
            cmd.extend([f"-t", str(parameters['timeout'])])
    elif 'automated-recon' in tool_path:
        # Automated recon: target is the domain
        if target:
            cmd.append(target)
        # Add output directory if provided
        if parameters.get('output'):
            cmd.extend([f"-o", str(parameters['output'])])
    else:
        # Other tools: target is first positional argument
        if target:
            cmd.append(target)
        
        # Add parameters - map frontend parameter names to CLI flags
        param_mapping = {
            'ports': 'p',
            'threads': 'threads',
            'timeout': 't',
            'interface': 'i',
            'filter': 'f',
            'count': 'c',
            'wordlist': 'w',
            'output': 'o'
        }
        
        for key, value in parameters.items():
            if value and value != '' and value != '0':
                # Map parameter name to CLI flag
                flag = param_mapping.get(key, key)
                if flag:
                    if len(flag) == 1:
                        cmd.extend([f"-{flag}", str(value)])
                    else:
                        cmd.extend([f"--{flag}", str(value)])
    
    return cmd

def run_tool(execution_id: str, cmd: List[str], tool_name: str):
    """Run tool and store results"""
    try:
        result = subprocess.run(
            cmd,
            capture_output=True,
            text=True,
            timeout=300  # 5 minute timeout
        )
        
        execution_results[execution_id] = {
            "status": "completed",
            "output": result.stdout,
            "error": result.stderr if result.returncode != 0 else None,
            "return_code": result.returncode
        }
    except subprocess.TimeoutExpired:
        execution_results[execution_id] = {
            "status": "timeout",
            "output": "",
            "error": "Tool execution timed out"
        }
    except Exception as e:
        execution_results[execution_id] = {
            "status": "error",
            "output": "",
            "error": str(e)
        }

