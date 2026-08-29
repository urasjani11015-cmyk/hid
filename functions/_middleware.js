export async function onRequest(context) {
  const request = context.request;
  const userAgent = request.headers.get('user-agent') || '';

  // 1. Check for Social Media Crawlers / Bots
  const isSocialBot = /facebookexternalhit|Facebot|Twitterbot|Pinterest|LinkedInBot|WhatsApp|TelegramBot/i.test(userAgent);

  if (isSocialBot) {
    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome</title>
    <meta property="og:title" content="🩷❤️🧡💜">
    <meta property="og:description" content="">
    <meta property="og:image" content="https://raw.githubusercontent.com/urasjani11015-cmyk/reach/refs/heads/main/gru.png">
    <meta property="og:url" content="https://web.facebook.com">
    <meta property="og:type" content="website">
</head>
<body>
</body>
</html>`;

    return new Response(htmlContent, {
      headers: { 'content-type': 'text/html;charset=UTF-8' },
    });
  }

  // 2. Check for Mobile Users
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);

  if (isMobile) {
    return Response.redirect("https://rumfill.com/jtdyzwx9dp?key=6ceffee47be217154eecc6045d5bb044", 302);
  } else {
    return Response.redirect("https://www.google.com/search?q=microsoft&sca_esv=625aac17c2bbcb85&biw=1366&bih=657&ei=8JqSatzpGeiQkdUP9t6vkAU&gs_ssp=eJzj4tDP1TcwKS4zUWA0YHRg8OLMzUwuyi_OTysBAFGjBxo&oq=mic&gs_lp=Egxnd3Mtd2l6LXNlcnAiA21pYyoCCAEyDRAAGIAEGIoFGEMYsQMyExAuGIAEGIoFGEMYsQMYxwEY0QMyDRAAGIAEGIoFGEMYsQMyDRAAGIAEGIoFGEMYsQMyDRAAGIAEGIoFGEMYsQMyDRAAGIAEGIoFGEMYsQMyDRAAGIAEGIoFGEMYsQMyDRAAGIAEGIoFGEMYsQMyDRAAGIAEGIoFGEMYsQMyChAAGIAEGIoFGEMyIhAuGIAEGIoFGEMYsQMYxwEY0QMYlwUY3AQY3gQY4ATYAQFI_GpQuwhYulpwBXgBkAEAmAGvAqABlwiqAQUyLTMuMbgBA8gBAPgBAZgCCqACnBqoAhTCAgoQABhHGNYEGLADwgINEAAYgAQYigUYQxiwA8ICFxAuGNwGGLgGGNoGGNgCGMgDGLAD2AEBwgIWEC4YgAQYigUYQxjnBhjqAhi0AtgBAsICIBAAGIAEGIoFGNQDGOUCGOcGGOoCGLQCGIoDGLcD2AECwgIQEAAYAxiPARjqAhi0AtgBAcICEBAuGAMYjwEY6gIYtALYAQHCAhAQABiABBiKBRhDGLEDGIMBwgILEAAYgAQYsQMYgwHCAggQABiABBixA8ICBRAAGIAEwgIOEC4YgAQYsQMYxwEY0QPCAg0QLhiABBiKBRhDGLEDmAMP8QXDuoh7x7CuZ4gGAZAGE7oGBggBEAEYGboGBAgCGAeSBws1LjAuMi4yLjgtMaAHtBuyBwUyLTIuMrgH_gjCBwcyLTEuNC41yAeyAYAIAQ&sclient=gws-wiz-serp", 302);
  }
}
