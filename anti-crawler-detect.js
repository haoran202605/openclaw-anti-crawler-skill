#!/usr/bin/env node
/**
 * 反爬虫检测工具
 * 检测网页常见的反爬虫机制和防护手段
 */

const http = require('http');
const https = require('https');
const { URL } = require('url');
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// 颜色输出
const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  magenta: '\x1b[35m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function logSection(title) {
  log('\n' + '='.repeat(60), 'cyan');
  log(`  ${title}`, 'magenta');
  log('='.repeat(60) + '\n', 'cyan');
}

function logResult(item, passed, details = '') {
  const icon = passed ? '✓' : '✗';
  const color = passed ? 'green' : 'red';
  log(`${icon} ${item}`, color);
  if (details) {
    log(`  ${details}`, 'reset');
  }
}

// 检查浏览器环境
function checkBrowserEnvironment() {
  logSection('1. 浏览器环境检测');

  const results = {
    userAgent: false,
    navigator: false,
    screen: false,
    language: false,
    timezone: false,
    platform: false
  };

  // 检查 User-Agent
  try {
    const ua = navigator.userAgent;
    results.userAgent = ua.length > 0;
    logResult('User-Agent', results.userAgent, ua);
  } catch (e) {
    logResult('User-Agent', false, '未检测到');
  }

  // 检查 navigator 对象
  try {
    const hasNavigator = typeof navigator !== 'undefined';
    results.navigator = hasNavigator;
    logResult('Navigator 对象', hasNavigator);
  } catch (e) {
    logResult('Navigator 对象', false, '未检测到');
  }

  // 检查 screen 对象
  try {
    const hasScreen = typeof screen !== 'undefined';
    results.screen = hasScreen;
    logResult('Screen 对象', hasScreen);
  } catch (e) {
    logResult('Screen 对象', false, '未检测到');
  }

  // 检查语言设置
  try {
    const lang = navigator.language;
    results.language = lang && lang.length > 0;
    logResult('语言设置', results.language, lang);
  } catch (e) {
    logResult('语言设置', false, '未检测到');
  }

  // 检查时区
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    results.timezone = tz && tz.length > 0;
    logResult('时区', results.timezone, tz);
  } catch (e) {
    logResult('时区', false, '未检测到');
  }

  // 检查平台
  try {
    const platform = navigator.platform;
    results.platform = platform && platform.length > 0;
    logResult('平台信息', results.platform, platform);
  } catch (e) {
    logResult('平台信息', false, '未检测到');
  }

  return results;
}

// 检查 IP 地址信息
function checkIPInfo(url) {
  logSection('2. IP 地址信息检测');

  const results = {
    ip: false,
    location: false,
    isp: false
  };

  try {
    const info = execSync(`nslookup "${url}"`, { encoding: 'utf-8' });
    const ipMatch = info.match(/Address: ([\d.]+)/g);
    if (ipMatch && ipMatch.length > 0) {
      results.ip = true;
      logResult('IP 地址检测', true, ipMatch.join(', '));
    } else {
      logResult('IP 地址检测', false, '无法获取');
    }
  } catch (e) {
    logResult('IP 地址检测', false, '检测失败');
  }

  // 尝试获取地理位置信息
  try {
    // 这里可以使用 ipinfo.io 等服务
    logResult('地理位置', false, '需要第三方 API 支持');
  } catch (e) {
    logResult('地理位置', false, '检测失败');
  }

  return results;
}

// 检查 HTTP 头信息
function checkHTTPHeaders(url) {
  logSection('3. HTTP 头信息检测');

  return new Promise((resolve) => {
    const results = {
      referer: false,
      userAgent: false,
      origin: false,
      cookie: false,
      accept: false,
      acceptLanguage: false,
      acceptEncoding: false,
      cacheControl: false
    };

    const parsedUrl = new URL(url);
    const options = {
      hostname: parsedUrl.hostname,
      port: parsedUrl.port || 80,
      path: parsedUrl.pathname + parsedUrl.search,
      method: 'GET',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
        'Accept-Encoding': 'gzip, deflate, br',
        'Connection': 'keep-alive'
      }
    };

    const req = http.request(options, (res) => {
      const headers = res.headers;

      if (headers['referer'] || headers['Referrer']) {
        results.referer = true;
        logResult('Referer 头', true, headers['referer'] || headers['Referrer']);
      } else {
        logResult('Referer 头', false, '未设置');
      }

      if (headers['user-agent'] || headers['User-Agent']) {
        results.userAgent = true;
        logResult('User-Agent 头', true, headers['user-agent'] || headers['User-Agent']);
      } else {
        logResult('User-Agent 头', false, '未设置');
      }

      if (headers['origin'] || headers['Origin']) {
        results.origin = true;
        logResult('Origin 头', true, headers['origin'] || headers['Origin']);
      } else {
        logResult('Origin 头', false, '未设置');
      }

      if (headers['set-cookie'] || headers['Set-Cookie']) {
        results.cookie = true;
        logResult('Cookie 设置', true, '已设置');
      } else {
        logResult('Cookie 设置', false, '未设置');
      }

      if (headers['accept'] || headers['Accept']) {
        results.accept = true;
        logResult('Accept 头', true, headers['accept'] || headers['Accept']);
      } else {
        logResult('Accept 头', false, '未设置');
      }

      if (headers['accept-language'] || headers['Accept-Language']) {
        results.acceptLanguage = true;
        logResult('Accept-Language 头', true, headers['accept-language'] || headers['Accept-Language']);
      } else {
        logResult('Accept-Language 头', false, '未设置');
      }

      if (headers['accept-encoding'] || headers['Accept-Encoding']) {
        results.acceptEncoding = true;
        logResult('Accept-Encoding 头', true, headers['accept-encoding'] || headers['Accept-Encoding']);
      } else {
        logResult('Accept-Encoding 头', false, '未设置');
      }

      if (headers['cache-control'] || headers['Cache-Control']) {
        results.cacheControl = true;
        logResult('Cache-Control 头', true, headers['cache-control'] || headers['Cache-Control']);
      } else {
        logResult('Cache-Control 头', false, '未设置');
      }

      res.on('data', () => {});
      res.on('end', () => {
        resolve(results);
      });
    });

    req.on('error', (e) => {
      logResult('HTTP 头检测', false, `错误: ${e.message}`);
      resolve(results);
    });

    req.end();
  });
}

// 检查 JavaScript 特性
function checkJavaScriptCapabilities() {
  logSection('4. JavaScript 能力检测');

  const results = {
    canvas: false,
    webGL: false,
    localStorage: false,
    sessionStorage: false,
    cookies: false,
    indexedDB: false,
    serviceWorker: false,
    webWorkers: false,
    geolocation: false,
    bluetooth: false,
    notification: false
  };

  try {
    // Canvas 检测
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    results.canvas = ctx !== null;
    logResult('Canvas API', results.canvas);
  } catch (e) {
    logResult('Canvas API', false, '未检测到');
  }

  try {
    // WebGL 检测
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    results.webGL = gl !== null;
    logResult('WebGL', results.webGL);
  } catch (e) {
    logResult('WebGL', false, '未检测到');
  }

  try {
    // LocalStorage
    results.localStorage = typeof localStorage !== 'undefined';
    logResult('LocalStorage', results.localStorage);
  } catch (e) {
    logResult('LocalStorage', false, '未检测到');
  }

  try {
    // SessionStorage
    results.sessionStorage = typeof sessionStorage !== 'undefined';
    logResult('SessionStorage', results.sessionStorage);
  } catch (e) {
    logResult('SessionStorage', false, '未检测到');
  }

  try {
    // Cookies
    results.cookies = document.cookie.length > 0;
    logResult('Cookies', results.cookies);
  } catch (e) {
    logResult('Cookies', false, '未检测到');
  }

  try {
    // IndexedDB
    results.indexedDB = typeof indexedDB !== 'undefined';
    logResult('IndexedDB', results.indexedDB);
  } catch (e) {
    logResult('IndexedDB', false, '未检测到');
  }

  try {
    // Service Worker
    results.serviceWorker = 'serviceWorker' in navigator;
    logResult('Service Worker', results.serviceWorker);
  } catch (e) {
    logResult('Service Worker', false, '未检测到');
  }

  try {
    // Web Workers
    results.webWorkers = typeof Worker !== 'undefined';
    logResult('Web Workers', results.webWorkers);
  } catch (e) {
    logResult('Web Workers', false, '未检测到');
  }

  try {
    // Geolocation
    results.geolocation = 'geolocation' in navigator;
    logResult('Geolocation', results.geolocation);
  } catch (e) {
    logResult('Geolocation', false, '未检测到');
  }

  try {
    // Bluetooth
    results.bluetooth = 'bluetooth' in navigator;
    logResult('Bluetooth', results.bluetooth);
  } catch (e) {
    logResult('Bluetooth', false, '未检测到');
  }

  try {
    // Notification
    results.notification = 'Notification' in window;
    logResult('Notification', results.notification);
  } catch (e) {
    logResult('Notification', false, '未检测到');
  }

  return results;
}

// 检查鼠标和触摸事件
function checkInputEvents() {
  logSection('5. 输入事件检测');

  const results = {
    mouseMove: false,
    mouseClick: false,
    mouseDown: false,
    mouseUp: false,
    touchStart: false,
    touchMove: false,
    touchEnd: false
  };

  try {
    results.mouseMove = typeof MouseEvent !== 'undefined';
    logResult('鼠标移动事件', results.mouseMove);
  } catch (e) {
    logResult('鼠标移动事件', false, '未检测到');
  }

  try {
    results.mouseClick = typeof MouseEvent !== 'undefined';
    logResult('鼠标点击事件', results.mouseClick);
  } catch (e) {
    logResult('鼠标点击事件', false, '未检测到');
  }

  try {
    results.mouseDown = typeof MouseEvent !== 'undefined';
    logResult('鼠标按下事件', results.mouseDown);
  } catch (e) {
    logResult('鼠标按下事件', false, '未检测到');
  }

  try {
    results.mouseUp = typeof MouseEvent !== 'undefined';
    logResult('鼠标抬起事件', results.mouseUp);
  } catch (e) {
    logResult('鼠标抬起事件', false, '未检测到');
  }

  try {
    results.touchStart = typeof TouchEvent !== 'undefined';
    logResult('触摸开始事件', results.touchStart);
  } catch (e) {
    logResult('触摸开始事件', false, '未检测到');
  }

  try {
    results.touchMove = typeof TouchEvent !== 'undefined';
    logResult('触摸移动事件', results.touchMove);
  } catch (e) {
    logResult('触摸移动事件', false, '未检测到');
  }

  try {
    results.touchEnd = typeof TouchEvent !== 'undefined';
    logResult('触摸结束事件', results.touchEnd);
  } catch (e) {
    logResult('触摸结束事件', false, '未检测到');
  }

  return results;
}

// 检查时间相关特性
function checkTimeCapabilities() {
  logSection('6. 时间检测能力');

  const results = {
    performance: false,
    performanceTiming: false,
    performanceNavigation: false,
    performanceMemory: false,
    performanceResourceTiming: false,
    performancePaintTiming: false,
    performanceLongTaskTiming: false,
    performanceResourceHints: false,
    Date: false,
    DateNow: false,
    DateParse: false,
    DateUTC: false,
    DateToString: false,
    setTimeout: false,
    setInterval: false,
    performanceNow: false
  };

  try {
    results.performance = typeof performance !== 'undefined';
    logResult('Performance API', results.performance);
  } catch (e) {
    logResult('Performance API', false, '未检测到');
  }

  try {
    results.performanceTiming = results.performance && 'timing' in performance;
    logResult('Performance Timing', results.performanceTiming);
  } catch (e) {
    logResult('Performance Timing', false, '未检测到');
  }

  try {
    results.performanceNavigation = results.performance && 'navigation' in performance;
    logResult('Performance Navigation', results.performanceNavigation);
  } catch (e) {
    logResult('Performance Navigation', false, '未检测到');
  }

  try {
    results.performanceMemory = results.performance && 'memory' in performance;
    logResult('Performance Memory', results.performanceMemory);
  } catch (e) {
    logResult('Performance Memory', false, '未检测到');
  }

  try {
    results.performanceResourceTiming = results.performance && 'resourceTiming' in performance;
    logResult('Performance Resource Timing', results.performanceResourceTiming);
  } catch (e) {
    logResult('Performance Resource Timing', false, '未检测到');
  }

  try {
    results.performancePaintTiming = results.performance && 'paint' in performance;
    logResult('Performance Paint Timing', results.performancePaintTiming);
  } catch (e) {
    logResult('Performance Paint Timing', false, '未检测到');
  }

  try {
    results.performanceLongTaskTiming = results.performance && 'longTaskTiming' in performance;
    logResult('Performance Long Task Timing', results.performanceLongTaskTiming);
  } catch (e) {
    logResult('Performance Long Task Timing', false, '未检测到');
  }

  try {
    results.performanceResourceHints = results.performance && 'resourceHints' in performance;
    logResult('Performance Resource Hints', results.performanceResourceHints);
  } catch (e) {
    logResult('Performance Resource Hints', false, '未检测到');
  }

  try {
    results.Date = typeof Date !== 'undefined';
    logResult('Date 对象', results.Date);
  } catch (e) {
    logResult('Date 对象', false, '未检测到');
  }

  try {
    results.DateNow = typeof Date.now === 'function';
    logResult('Date.now', results.DateNow);
  } catch (e) {
    logResult('Date.now', false, '未检测到');
  }

  try {
    results.DateParse = typeof Date.parse === 'function';
    logResult('Date.parse', results.DateParse);
  } catch (e) {
    logResult('Date.parse', false, '未检测到');
  }

  try {
    results.DateUTC = typeof Date.UTC === 'function';
    logResult('Date.UTC', results.DateUTC);
  } catch (e) {
    logResult('Date.UTC', false, '未检测到');
  }

  try {
    results.DateToString = typeof Date.toString === 'function';
    logResult('Date.toString', results.DateToString);
  } catch (e) {
    logResult('Date.toString', false, '未检测到');
  }

  try {
    results.setTimeout = typeof setTimeout === 'function';
    logResult('setTimeout', results.setTimeout);
  } catch (e) {
    logResult('setTimeout', false, '未检测到');
  }

  try {
    results.setInterval = typeof setInterval === 'function';
    logResult('setInterval', results.setInterval);
  } catch (e) {
    logResult('setInterval', false, '未检测到');
  }

  try {
    results.performanceNow = results.performance && 'now' in performance;
    logResult('performance.now', results.performanceNow);
  } catch (e) {
    logResult('performance.now', false, '未检测到');
  }

  return results;
}

// 检查反爬虫常见特征
function checkAntiCrawlerFeatures() {
  logSection('7. 反爬虫特征检测');

  const results = {
    ipBased: false,
    deviceBased: false,
    behaviorBased: false,
    challengeBased: false,
    fingerprintBased: false,
    botDetection: false,
    rateLimit: false,
    CAPTCHA: false,
    JavaScriptChallenge: false,
    hCaptcha: false,
    reCAPTCHA: false,
    CloudflareTurnstile: false,
    WAF: false
  };

  // IP 基础检测
  try {
    const ip = document.getElementById('ip');
    if (ip) {
      results.ipBased = true;
      logResult('IP 地址检测', true, ip.textContent);
    } else {
      logResult('IP 地址检测', false, '未检测到 IP 显示');
    }
  } catch (e) {
    logResult('IP 地址检测', false, '未检测到');
  }

  // 设备指纹检测
  try {
    const fingerprint = document.getElementById('fingerprint');
    if (fingerprint) {
      results.deviceBased = true;
      logResult('设备指纹检测', true, '已检测到指纹元素');
    } else {
      logResult('设备指纹检测', false, '未检测到指纹元素');
    }
  } catch (e) {
    logResult('设备指纹检测', false, '未检测到');
  }

  // 行为分析检测
  try {
    const behavior = document.getElementById('behavior');
    if (behavior) {
      results.behaviorBased = true;
      logResult('行为分析检测', true, '已检测到行为分析元素');
    } else {
      logResult('行为分析检测', false, '未检测到行为分析元素');
    }
  } catch (e) {
    logResult('行为分析检测', false, '未检测到');
  }

  // 挑战检测
  try {
    const challenge = document.querySelector('[class*="challenge"], [id*="challenge"]');
    if (challenge) {
      results.challengeBased = true;
      logResult('挑战页面检测', true, '已检测到挑战元素');
    } else {
      logResult('挑战页面检测', false, '未检测到挑战元素');
    }
  } catch (e) {
    logResult('挑战页面检测', false, '未检测到');
  }

  // CAPTCHA 检测
  try {
    const captcha = document.querySelector('.g-recaptcha, #captcha, .captcha, [class*="recaptcha"], [id*="recaptcha"]');
    if (captcha) {
      results.CAPTCHA = true;
      logResult('CAPTCHA 检测', true, '已检测到 CAPTCHA 元素');
    } else {
      logResult('CAPTCHA 检测', false, '未检测到 CAPTCHA 元素');
    }
  } catch (e) {
    logResult('CAPTCHA 检测', false, '未检测到');
  }

  // JavaScript Challenge 检测
  try {
    const jsChallenge = document.querySelector('[class*="js-challenge"], [id*="js-challenge"], .cf-challenge');
    if (jsChallenge) {
      results.javascriptChallenge = true;
      logResult('JavaScript Challenge 检测', true, '已检测到 JS Challenge 元素');
    } else {
      logResult('JavaScript Challenge 检测', false, '未检测到 JS Challenge 元素');
    }
  } catch (e) {
    logResult('JavaScript Challenge 检测', false, '未检测到');
  }

  // Cloudflare Turnstile 检测
  try {
    const turnstile = document.querySelector('.cf-turnstile, [id*="turnstile"], [class*="turnstile"]');
    if (turnstile) {
      results.cloudflareTurnstile = true;
      logResult('Cloudflare Turnstile 检测', true, '已检测到 Turnstile 元素');
    } else {
      logResult('Cloudflare Turnstile 检测', false, '未检测到 Turnstile 元素');
    }
  } catch (e) {
    logResult('Cloudflare Turnstile 检测', false, '未检测到');
  }

  // hCaptcha 检测
  try {
    const hcaptcha = document.querySelector('.h-captcha, [id*="h-captcha"], [class*="hcaptcha"]');
    if (hcaptcha) {
      results.hcaptcha = true;
      logResult('hCaptcha 检测', true, '已检测到 hCaptcha 元素');
    } else {
      logResult('hCaptcha 检测', false, '未检测到 hCaptcha 元素');
    }
  } catch (e) {
    logResult('hCaptcha 检测', false, '未检测到');
  }

  // reCAPTCHA 检测
  try {
    const recaptcha = document.querySelector('.g-recaptcha-response, [id*="g-recaptcha"], [class*="g-recaptcha"]');
    if (recaptcha) {
      results.recaptcha = true;
      logResult('reCAPTCHA 检测', true, '已检测到 reCAPTCHA 元素');
    } else {
      logResult('reCAPTCHA 检测', false, '未检测到 reCAPTCHA 元素');
    }
  } catch (e) {
    logResult('reCAPTCHA 检测', false, '未检测到');
  }

  // WAF 检测
  try {
    const waf = document.querySelector('[class*="waf"], [id*="waf"], [class*="firewall"], [id*="firewall"]');
    if (waf) {
      results.waf = true;
      logResult('WAF 检测', true, '已检测到 WAF 元素');
    } else {
      logResult('WAF 检测', false, '未检测到 WAF 元素');
    }
  } catch (e) {
    logResult('WAF 检测', false, '未检测到');
  }

  return results;
}

// 检查反爬虫脚本
function checkAntiCrawlerScripts() {
  logSection('8. 反爬虫脚本检测');

  const results = {
    botDetector: false,
    crawlerDetector: false,
    requestTracker: false,
    behaviorAnalyzer: false,
    fingerprintTracker: false,
    mouseTracker: false,
    keyboardTracker: false,
    timingAttack: false
  };

  const suspiciousScripts = [
    'bot',
    'crawler',
    'spider',
    'scrape',
    'monitor',
    'track',
    'analyze',
    'behavior',
    'fingerprint',
    'mouse',
    'keyboard',
    'timing',
    'challenge',
    'captcha'
  ];

  try {
    const scripts = Array.from(document.scripts);
    const suspiciousScriptsFound = scripts.filter(script => {
      const src = script.src.toLowerCase();
      const content = script.textContent.toLowerCase();
      return suspiciousScripts.some(keyword =>
        src.includes(keyword) || content.includes(keyword)
      );
    });

    if (suspiciousScriptsFound.length > 0) {
      results.botDetector = true;
      logResult('Bot 检测脚本', true, `发现 ${suspiciousScriptsFound.length} 个可疑脚本`);
    } else {
      logResult('Bot 检测脚本', false, '未检测到');
    }
  } catch (e) {
    logResult('Bot 检测脚本', false, '未检测到');
  }

  try {
    const scripts = Array.from(document.scripts);
    const crawlerScriptsFound = scripts.filter(script => {
      const src = script.src.toLowerCase();
      const content = script.textContent.toLowerCase();
      return src.includes('crawler') || content.includes('crawler');
    });

    if (crawlerScriptsFound.length > 0) {
      results.crawlerDetector = true;
      logResult('Crawler 检测脚本', true, `发现 ${crawlerScriptsFound.length} 个爬虫检测脚本`);
    } else {
      logResult('Crawler 检测脚本', false, '未检测到');
    }
  } catch (e) {
    logResult('Crawler 检测脚本', false, '未检测到');
  }

  try {
    const scripts = Array.from(document.scripts);
    const requestScriptsFound = scripts.filter(script => {
      const src = script.src.toLowerCase();
      const content = script.textContent.toLowerCase();
      return src.includes('request') || content.includes('request');
    });

    if (requestScriptsFound.length > 0) {
      results.requestTracker = true;
      logResult('请求追踪脚本', true, `发现 ${requestScriptsFound.length} 个请求追踪脚本`);
    } else {
      logResult('请求追踪脚本', false, '未检测到');
    }
  } catch (e) {
    logResult('请求追踪脚本', false, '未检测到');
  }

  try {
    const scripts = Array.from(document.scripts);
    const behaviorScriptsFound = scripts.filter(script => {
      const src = script.src.toLowerCase();
      const content = script.textContent.toLowerCase();
      return src.includes('behavior') || content.includes('behavior');
    });

    if (behaviorScriptsFound.length > 0) {
      results.behaviorAnalyzer = true;
      logResult('行为分析脚本', true, `发现 ${behaviorScriptsFound.length} 个行为分析脚本`);
    } else {
      logResult('行为分析脚本', false, '未检测到');
    }
  } catch (e) {
    logResult('行为分析脚本', false, '未检测到');
  }

  try {
    const scripts = Array.from(document.scripts);
    const fingerprintScriptsFound = scripts.filter(script => {
      const src = script.src.toLowerCase();
      const content = script.textContent.toLowerCase();
      return src.includes('fingerprint') || content.includes('fingerprint');
    });

    if (fingerprintScriptsFound.length > 0) {
      results.fingerprintTracker = true;
      logResult('指纹追踪脚本', true, `发现 ${fingerprintScriptsFound.length} 个指纹追踪脚本`);
    } else {
      logResult('指纹追踪脚本', false, '未检测到');
    }
  } catch (e) {
    logResult('指纹追踪脚本', false, '未检测到');
  }

  try {
    const scripts = Array.from(document.scripts);
    const mouseScriptsFound = scripts.filter(script => {
      const src = script.src.toLowerCase();
      const content = script.textContent.toLowerCase();
      return src.includes('mouse') || content.includes('mouse');
    });

    if (mouseScriptsFound.length > 0) {
      results.mouseTracker = true;
      logResult('鼠标追踪脚本', true, `发现 ${mouseScriptsFound.length} 个鼠标追踪脚本`);
    } else {
      logResult('鼠标追踪脚本', false, '未检测到');
    }
  } catch (e) {
    logResult('鼠标追踪脚本', false, '未检测到');
  }

  try {
    const scripts = Array.from(document.scripts);
    const keyboardScriptsFound = scripts.filter(script => {
      const src = script.src.toLowerCase();
      const content = script.textContent.toLowerCase();
      return src.includes('keyboard') || content.includes('keyboard');
    });

    if (keyboardScriptsFound.length > 0) {
      results.keyboardTracker = true;
      logResult('键盘追踪脚本', true, `发现 ${keyboardScriptsFound.length} 个键盘追踪脚本`);
    } else {
      logResult('键盘追踪脚本', false, '未检测到');
    }
  } catch (e) {
    logResult('键盘追踪脚本', false, '未检测到');
  }

  try {
    const scripts = Array.from(document.scripts);
    const timingScriptsFound = scripts.filter(script => {
      const src = script.src.toLowerCase();
      const content = script.textContent.toLowerCase();
      return src.includes('timing') || content.includes('timing');
    });

    if (timingScriptsFound.length > 0) {
      results.timingAttack = true;
      logResult('时序攻击检测脚本', true, `发现 ${timingScriptsFound.length} 个时序攻击检测脚本`);
    } else {
      logResult('时序攻击检测脚本', false, '未检测到');
    }
  } catch (e) {
    logResult('时序攻击检测脚本', false, '未检测到');
  }

  return results;
}

// 生成检测报告
function generateReport(results) {
  logSection('检测报告总结');

  const totalChecks = Object.values(results).reduce((sum, checks) => {
    return sum + Object.values(checks).filter(Boolean).length;
  }, 0);

  const passedChecks = Object.values(results).reduce((sum, checks) => {
    return sum + Object.values(checks).filter(Boolean).length;
  }, 0);

  const failedChecks = totalChecks - passedChecks;

  log(`总检测项: ${totalChecks}`, 'cyan');
  log(`通过: ${passedChecks}`, 'green');
  log(`未通过: ${failedChecks}`, 'red');

  // 评估反爬虫强度
  const antiCrawlerStrength = Object.values(results.antiCrawlerFeatures).filter(Boolean).length;
  let strengthLevel = '低';
  let strengthColor = 'green';

  if (antiCrawlerStrength >= 5) {
    strengthLevel = '高';
    strengthColor = 'red';
  } else if (antiCrawlerStrength >= 3) {
    strengthLevel = '中';
    strengthColor = 'yellow';
  }

  log(`\n反爬虫强度: ${strengthLevel}`, strengthColor);

  // 检测到的反爬虫技术
  const detectedTechniques = [];

  if (results.antiCrawlerFeatures.CAPTCHA) detectedTechniques.push('CAPTCHA 验证');
  if (results.antiCrawlerFeatures.javascriptChallenge) detectedTechniques.push('JavaScript Challenge');
  if (results.antiCrawlerFeatures.cloudflareTurnstile) detectedTechniques.push('Cloudflare Turnstile');
  if (results.antiCrawlerFeatures.hcaptcha) detectedTechniques.push('hCaptcha');
  if (results.antiCrawlerFeatures.recaptcha) detectedTechniques.push('reCAPTCHA');
  if (results.antiCrawlerFeatures.waf) detectedTechniques.push('WAF 防火墙');
  if (results.antiCrawlerFeatures.challengeBased) detectedTechniques.push('基础挑战页面');

  if (detectedTechniques.length > 0) {
    log('\n检测到的反爬虫技术:', 'yellow');
    detectedTechniques.forEach(tech => {
      log(`  - ${tech}`, 'reset');
    });
  }

  // 检测到的检测脚本
  const detectedScripts = [];

  if (results.antiCrawlerScripts.botDetector) detectedScripts.push('Bot 检测脚本');
  if (results.antiCrawlerScripts.crawlerDetector) detectedScripts.push('Crawler 检测脚本');
  if (results.antiCrawlerScripts.requestTracker) detectedScripts.push('请求追踪脚本');
  if (results.antiCrawlerScripts.behaviorAnalyzer) detectedScripts.push('行为分析脚本');
  if (results.antiCrawlerScripts.fingerprintTracker) detectedScripts.push('指纹追踪脚本');
  if (results.antiCrawlerScripts.mouseTracker) detectedScripts.push('鼠标追踪脚本');
  if (results.antiCrawlerScripts.keyboardTracker) detectedScripts.push('键盘追踪脚本');
  if (results.antiCrawlerScripts.timingAttack) detectedScripts.push('时序攻击检测脚本');

  if (detectedScripts.length > 0) {
    log('\n检测到的检测脚本:', 'yellow');
    detectedScripts.forEach(script => {
      log(`  - ${script}`, 'reset');
    });
  }

  log('\n' + '='.repeat(60), 'cyan');
  log('检测完成', 'magenta');
  log('='.repeat(60) + '\n', 'cyan');
}

// 主函数
async function main(url) {
  if (!url) {
    log('使用方法: node anti-crawler-detect.js <URL>', 'yellow');
    log('示例: node anti-crawler-detect.js https://example.com', 'yellow');
    process.exit(1);
  }

  logSection('反爬虫检测工具', 'cyan');
  log(`目标 URL: ${url}`, 'magenta');

  try {
    // 检查浏览器环境
    const browserResults = checkBrowserEnvironment();

    // 检查 IP 信息
    const ipResults = checkIPInfo(url);

    // 检查 HTTP 头
    const headerResults = await checkHTTPHeaders(url);

    // 检查 JavaScript 能力
    const jsResults = checkJavaScriptCapabilities();

    // 检查输入事件
    const inputResults = checkInputEvents();

    // 检查时间能力
    const timeResults = checkTimeCapabilities();

    // 检查反爬虫特征
    const antiCrawlerResults = checkAntiCrawlerFeatures();

    // 检查反爬虫脚本
    const scriptResults = checkAntiCrawlerScripts();

    // 生成报告
    generateReport({
      browser: browserResults,
      ip: ipResults,
      headers: headerResults,
      javascript: jsResults,
      input: inputResults,
      time: timeResults,
      antiCrawlerFeatures: antiCrawlerResults,
      antiCrawlerScripts: scriptResults
    });

  } catch (error) {
    log(`检测过程中发生错误: ${error.message}`, 'red');
    process.exit(1);
  }
}

// 运行主函数
const args = process.argv.slice(2);
const targetUrl = args[0];

main(targetUrl);
