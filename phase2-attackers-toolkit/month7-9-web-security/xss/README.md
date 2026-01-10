# XSS Payload Generator

This directory contains tools for generating and testing XSS (Cross-Site Scripting) payloads.

## Files

- `xss-generator.py`: XSS payload generator script
- `payloads.json`: JSON file containing XSS payloads
- `README.md`: This file

## Usage

### Generate Payloads

```bash
python3 xss-generator.py
```

### Save to File

```bash
python3 xss-generator.py -o my_payloads.txt
```

### Generate JSON Format

```bash
python3 xss-generator.py -f json -o payloads.json
```

### Generate Both Formats

```bash
python3 xss-generator.py -f both -o payloads
```

## Payload Categories

1. **Basic Payloads**: Standard XSS payloads using script tags and event handlers
2. **Encoded Payloads**: URL, HTML, Unicode, and Base64 encoded variations
3. **Filter Bypass**: Payloads designed to bypass common WAFs and filters
4. **DOM-Based**: Payloads for DOM-based XSS vulnerabilities

## Testing XSS

### Manual Testing

1. Identify input fields (search, forms, URL parameters)
2. Test with basic payload: `<script>alert('XSS')</script>`
3. If filtered, try encoded variations
4. Test in different contexts (HTML, JavaScript, attributes)

### Using Burp Suite

1. Intercept request in Burp Suite
2. Send to Repeater
3. Insert payloads from generator
4. Analyze responses for:
   - Reflected payloads
   - Stored payloads
   - DOM manipulation

## Important Notes

- This tool is for **educational purposes only**
- Only use on systems you **own** or have **explicit permission** to test
- Unauthorized testing is **illegal**
- XSS can be used for session hijacking, defacement, and more
- Always test in isolated environments

## Remediation

- Input validation and sanitization
- Output encoding (HTML, JavaScript, URL)
- Content Security Policy (CSP)
- Use frameworks with built-in XSS protection
- Regular security testing

