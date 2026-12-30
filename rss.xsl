<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
<xsl:output method="html" encoding="UTF-8"/>
<xsl:template match="/">
<html lang="id"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/>
<title><xsl:value-of select="rss/channel/title"/></title>
<style>body{font-family:system-ui,sans-serif;background:#f4f7f0;color:#17211a;margin:0;padding:24px}main{max-width:820px;margin:auto}h1{color:#0b4f2e;font-size:26px}.sub{color:#5a665e}article{background:#fff;border:1px solid #e2e8de;border-radius:12px;padding:16px;margin:12px 0}article a{color:#0b4f2e;text-decoration:none;font-size:17px}article p{color:#5a665e;font-size:14px;margin:6px 0 0}</style></head>
<body><main><h1><xsl:value-of select="rss/channel/title"/></h1>
<p class="sub"><xsl:value-of select="rss/channel/description"/></p>
<p class="sub">Ini umpan RSS. Salin alamat halaman ini ke aplikasi pembaca RSS untuk berlangganan artikel terbaru.</p>
<xsl:for-each select="rss/channel/item"><article><a href="{link}"><xsl:value-of select="title"/></a><p><xsl:value-of select="description"/></p></article></xsl:for-each>
</main></body></html></xsl:template></xsl:stylesheet>