# SQL Injection Testing Tools

This directory contains tools and payloads for testing SQL injection vulnerabilities.

## Files

- `sqli-tester.py`: Automated SQL injection testing tool
- `payloads.txt`: Comprehensive library of SQL injection payloads
- `README.md`: This file

## Usage

### Basic Usage

```bash
python3 sqli-tester.py "http://vulnerable-site.com/search?id=1"
```

### Testing Multiple Parameters

The tool automatically detects and tests all parameters in the URL:

```bash
python3 sqli-tester.py "http://vulnerable-site.com/search?id=1&user=admin&category=books"
```

### Using Custom Payloads

Edit `payloads.txt` to add custom payloads, then modify `sqli-tester.py` to load from file.

## Payload Categories

1. **Authentication Bypass**: Bypass login forms
2. **Union-Based**: Extract data using UNION SELECT
3. **Boolean-Based Blind**: Test for vulnerabilities without errors
4. **Time-Based Blind**: Test using time delays
5. **Error-Based**: Extract information from error messages
6. **Stacked Queries**: Execute multiple queries
7. **Database-Specific**: Payloads for MySQL, PostgreSQL, MSSQL, Oracle

## Important Notes

- This tool is for **educational purposes only**
- Only use on systems you **own** or have **explicit permission** to test
- Unauthorized testing is **illegal**
- Manual verification with Burp Suite is recommended
- This tool may not detect all SQL injection vulnerabilities

## Manual Testing with Burp Suite

1. Intercept request in Burp Suite
2. Send to Repeater
3. Test each parameter with payloads from `payloads.txt`
4. Analyze responses for:
   - SQL error messages
   - Different response lengths
   - Time delays
   - Successful authentication bypass

## Remediation

- Use parameterized queries (prepared statements)
- Input validation and sanitization
- Least privilege database access
- Web Application Firewall (WAF)
- Regular security testing

