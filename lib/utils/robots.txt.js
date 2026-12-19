import fs from 'fs'

export function generateRobotsTxt(props) {
  const { siteInfo } = props
  const LINK = siteInfo?.link
  const content = `
    User-agent: *
    Content-Signal: search=yes, ai-train=no
    Allow: /

    User-agent: GPTBot
    Disallow: /

    User-agent: ClaudeBot
    Disallow: /

    User-agent: CCBot
    Disallow: /

    User-agent: Google-Extended
    Disallow: /

    User-agent: meta-externalagent
    Disallow: /

    User-agent: Amazonbot
    Disallow: /

    User-agent: Bytespider
    Disallow: /
  
    # Host
    Host: ${LINK}
  
    # Sitemaps
    Sitemap: ${LINK}/sitemap.xml
  
    `
  try {
    fs.mkdirSync('./public', { recursive: true })
    fs.writeFileSync('./public/robots.txt', content)
  } catch (error) {
    // 在vercel运行环境是只读的，这里会报错；
    // 但在vercel编译阶段、或VPS等其他平台这行代码会成功执行
  }
}
