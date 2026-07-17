# Anti-Crawler Detection Skill

## Description
Comprehensive anti-crawler detection tool that analyzes web pages for various anti-scraping mechanisms and protection techniques.

## What It Detects

### Browser Environment
- User-Agent
- Navigator object
- Screen properties
- Language and timezone
- Platform information

### HTTP Headers
- Referer, User-Agent, Origin
- Cookie settings
- Accept headers
- Cache-Control

### JavaScript Capabilities
- Canvas API, WebGL
- LocalStorage, SessionStorage, IndexedDB
- Service Workers, Web Workers
- Geolocation, Bluetooth, Notification

### Input Events
- Mouse events (move, click, down, up)
- Touch events (start, move, end)

### Time Detection
- Performance API
- Date object
- setTimeout/setInterval
- performance.now()

### Anti-Crawler Features
- CAPTCHA (reCAPTCHA, hCaptcha, Cloudflare Turnstile)
- JavaScript Challenge
- WAF (Web Application Firewall)
- Challenge pages
- IP detection
- Device fingerprinting
- Behavior analysis

### Detection Scripts
- Bot detection scripts
- Crawler detection scripts
- Request tracking scripts
- Behavior analysis scripts
- Fingerprint tracking scripts
- Mouse/keyboard tracking scripts
- Timing attack detection scripts

## Usage

### In Browser Console
```javascript
// Run the detection tool
node anti-crawler-detect.js <URL>
```

### Command Line
```bash
node anti-crawler-detect.js https://example.com
```

## Output

The tool provides:
- ✓/✗ status for each check
- Detailed values for detected items
- Anti-crawler strength assessment (Low/Medium/High)
- List of detected techniques
- List of detection scripts
- Color-coded output for readability

## Strength Assessment

- **Low**: < 3 anti-crawler features
- **Medium**: 3-4 anti-crawler features
- **High**: 5+ anti-crawler features

## Purpose

This skill helps:
1. Understand target website's anti-scraping mechanisms
2. Analyze protection strength
3. Identify potential bypass points
4. Learn anti-crawler technology principles

## Notes

- Best run in browser environment for complete information
- Some checks require third-party API support
- Results are for analysis purposes only
- Please comply with target site's robots.txt and terms of service
