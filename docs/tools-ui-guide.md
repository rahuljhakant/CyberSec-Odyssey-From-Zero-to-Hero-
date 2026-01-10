# Tools UI Guide

## Overview

The Tools UI provides a web-based interface to execute security tools against web applications, routers, and other targets. All tools from the CyberSec Odyssey project are accessible through this interface.

## Accessing the Tools UI

1. Start the web platform:
   ```bash
   docker-compose up
   ```
   Or start individually:
   ```bash
   cd web-platform/backend && uvicorn app.main:app
   cd web-platform/frontend && npm start
   ```

2. Navigate to: `http://localhost:3000/tools`

## Available Tools

### Network Tools

#### Network Scanner
- **Purpose**: Scan for open ports on target hosts
- **Target Format**: IP address or hostname
- **Parameters**:
  - `ports`: Port range (e.g., "1-1024" or "80,443,8080")
  - `threads`: Number of threads (default: 100)
  - `timeout`: Connection timeout in seconds (default: 1.0)
- **Example**: 
  - Target: `192.168.1.1`
  - Ports: `1-1000`
  - Threads: `50`

#### Packet Sniffer
- **Purpose**: Capture and analyze network packets
- **Target Format**: Network interface name (optional)
- **Parameters**:
  - `interface`: Network interface (leave empty for default)
  - `filter`: BPF filter (e.g., "tcp port 80")
  - `count`: Number of packets (0 = unlimited)
- **Example**:
  - Filter: `tcp port 80`
  - Count: `100`

### Web Security Tools

#### SQL Injection Tester
- **Purpose**: Test for SQL injection vulnerabilities
- **Target Format**: Full URL with parameters
- **Parameters**:
  - `url`: Target URL (e.g., "http://example.com/search?id=1")
  - `timeout`: Request timeout (default: 10)
- **Example**:
  - Target: `http://vulnerable-site.com/search?id=1`

#### XSS Payload Generator
- **Purpose**: Generate XSS payloads for testing
- **Target Format**: Not required (generates payloads)
- **Parameters**:
  - `format`: Output format (txt/json/both)
- **Example**:
  - Format: `both`

#### Subdomain Enumerator
- **Purpose**: Enumerate subdomains of a target domain
- **Target Format**: Domain name
- **Parameters**:
  - `wordlist`: Path to wordlist file (optional)
  - `threads`: Number of threads (default: 50)
- **Example**:
  - Target: `example.com`
  - Threads: `100`

### Reconnaissance Tools

#### Automated Recon
- **Purpose**: Perform comprehensive reconnaissance
- **Target Format**: Domain name
- **Parameters**:
  - `domain`: Target domain
  - `output`: Output directory (optional)
- **Example**:
  - Target: `example.com`

## Using the Tools UI

### Step 1: Select a Tool
- Browse available tools by category
- Click on a tool card to select it

### Step 2: Configure Parameters
- Enter the target (IP, URL, or domain)
- Adjust parameters as needed
- Review tool description for guidance

### Step 3: Execute
- Click "Execute Tool" button
- Wait for execution to complete
- Results will appear automatically

### Step 4: Review Results
- Check execution status
- Review output in the results panel
- Check for any errors

## Security Warnings

⚠️ **IMPORTANT**: 
- These tools are for **educational purposes only**
- Only use on systems you **own** or have **explicit permission** to test
- Unauthorized use is **illegal**
- Always test in isolated lab environments
- Never use against production systems without authorization

## Troubleshooting

### Tool Not Found
- Ensure the tool script exists in the project
- Check file permissions
- Verify Python path is correct

### Execution Timeout
- Some tools may take longer to execute
- Increase timeout if needed
- Check target accessibility

### Permission Errors
- Some tools require elevated privileges
- Run backend with appropriate permissions
- Check file system permissions

## API Endpoints

### Execute Tool
```
POST /api/tools/execute
Body: {
  "tool_name": "network-scanner",
  "target": "192.168.1.1",
  "parameters": {
    "ports": "1-1024",
    "threads": 100
  },
  "tool_type": "network"
}
```

### Check Status
```
GET /api/tools/status/{execution_id}
```

### List Tools
```
GET /api/tools/list
```

## Best Practices

1. **Start Small**: Test with small port ranges or limited scans
2. **Monitor Resources**: Watch system resources during execution
3. **Document Results**: Save important findings
4. **Practice Safely**: Always use isolated lab environments
5. **Learn Continuously**: Study tool outputs to understand results

## Future Enhancements

- Real-time output streaming
- Result export functionality
- Tool scheduling
- Result history
- Custom tool integration
- Multi-target scanning
- Report generation

