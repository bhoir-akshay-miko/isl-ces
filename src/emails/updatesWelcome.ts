// Generated from the designed email HTML: edit the markup here, but keep every
// {placeholder} ({booking_link}, {unsubscribe_link}) and the gmail-screen / gmail-difference wrappers on all text.
// See the comment in <head> for why the wrappers are there.
export const updatesWelcomeHtml = `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="x-apple-disable-message-reformatting">
<meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<title>You're on the list · Inner Sky Labs</title>
<!--[if mso]>
<noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript>
<style>td,th,div,p,a,span{font-family:Arial,Helvetica,sans-serif !important;}</style>
<![endif]-->
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet">
<!-- NOTE: CSS is split into several <style> blocks on purpose. Gmail drops an ENTIRE <style>
     block if it contains anything it can't parse (:root, attribute selectors, unknown
     properties...).

     GMAIL iOS/ANDROID DARK MODE: the fix is INLINE on every text wrapper, not in a <style> block:
       <div class="gmail-screen" style="background-color:#0A0E0D;mix-blend-mode:screen;">
         <div class="gmail-difference" style="background-color:#0A0E0D;mix-blend-mode:difference;">text</div></div>
     Gmail only recolours inline colours, so in dark mode it turns the text dark AND these wrapper
     backgrounds light; the difference/screen blend then flips the text back to its real colour.
     Section backgrounds use one-colour gradient images, which Gmail never recolours. No CSS borders.
     In every other client the wrappers match the surface behind them, so they make no visible difference.
     Keep these wrappers on any new WHITE or GREY text, never on teal or mint: the blend flips a colour's hue, so teal and mint turn pink. Small labels are teal (#2FC29C) with no wrapper, which Gmail leaves alone. Wrap a white button label in inline-block spans and keep its teal arrow outside them. Set the wrappers to the colour of the cell it sits on
     (#0A0E0D for the page, #0F1513 inside the CES card). -->
<style>
body{margin:0 !important;padding:0 !important;width:100% !important;background-color:#050807}
table{border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0}
img{border:0;outline:none;text-decoration:none;-ms-interpolation-mode:bicubic;display:block}
a{text-decoration:none}
</style>

<style>
:root{color-scheme:light dark}
a[x-apple-data-detectors]{color:inherit !important;text-decoration:none !important;font-size:inherit !important;font-family:inherit !important;font-weight:inherit !important;line-height:inherit !important}
</style>

<style>
/* Apple Mail, iOS Mail, Outlook for Mac: the same colours in dark mode. */
@media (prefers-color-scheme: dark){
  .bg-outer{background-color:#050807 !important;background-image:linear-gradient(#050807,#050807) !important}
  .bg-night{background-color:#0A0E0D !important;background-image:linear-gradient(#0A0E0D,#0A0E0D) !important}
  .bg-teal{background-color:#2FC29C !important;background-image:linear-gradient(#2FC29C,#2FC29C) !important}
  .bg-line{background-color:#22302C !important;background-image:linear-gradient(#22302C,#22302C) !important}
  .bg-card{background-color:#0F1513 !important;background-image:linear-gradient(#0F1513,#0F1513) !important}
  .t-star{color:#F2F5F4 !important} .t-muted{color:#A9B5B1 !important} .t-mint{color:#C4EEDF !important}
  .t-teal{color:#2FC29C !important} .t-dim{color:#8A9692 !important}
}
</style>

<style>
/* Outlook.com, Outlook iOS/Android: restore original colours. */
[data-ogsb] .bg-outer{background-color:#050807 !important}
[data-ogsb] .bg-night{background-color:#0A0E0D !important}
[data-ogsb] .bg-teal{background-color:#2FC29C !important}
[data-ogsb] .bg-line{background-color:#22302C !important}
[data-ogsb] .bg-card{background-color:#0F1513 !important}
[data-ogsc] .t-star{color:#F2F5F4 !important} [data-ogsc] .t-muted{color:#A9B5B1 !important}
[data-ogsc] .t-mint{color:#C4EEDF !important} [data-ogsc] .t-teal{color:#2FC29C !important} [data-ogsc] .t-dim{color:#8A9692 !important}
</style>

<style>
@media only screen and (max-width:620px){
  .container{width:100% !important}
  .px{padding-left:20px !important;padding-right:20px !important}
  .fluid{width:100% !important;max-width:100% !important;height:auto !important}
  .stack{display:block !important;width:100% !important;text-align:left !important;padding:0 0 18px 0 !important}
  .stack-center{text-align:center !important}
}
</style>
</head>
<body id="body" class="body bg-outer" style="margin:0;padding:0;background-color:#050807;background-image:linear-gradient(#050807,#050807);">

<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:#050807;opacity:0;">
You're on the list. First up: CES 2027, Booth #54844 at The Venetian Expo.&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;
</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#050807" class="bg-outer" style="background-color:#050807;background-image:linear-gradient(#050807,#050807);">
<tr><td align="center" bgcolor="#050807" class="bg-outer" style="background-color:#050807;background-image:linear-gradient(#050807,#050807);padding:24px 0 32px;">

  <!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" align="center"><tr><td><![endif]-->
  <table role="presentation" class="container bg-night" width="600" cellpadding="0" cellspacing="0" border="0" bgcolor="#0A0E0D" style="width:600px;max-width:600px;background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);">

    <!-- HEADER -->
    <tr>
      <td bgcolor="#0A0E0D" class="bg-night px" style="background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);padding:10px 20px;">
        <!-- Logo left, label right: two tables floated with align="left"/"right". Gmail's app
             shrinks a 2-cell width="100%" table to its content, which glued the label to the logo. -->
        <table role="presentation" align="left" cellpadding="0" cellspacing="0" border="0">
          <tr><td valign="middle"><a href="https://innerskylabs.ai" target="_blank"><img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/email3_logo.png?v=1797501914" width="113" height="38" alt="Inner Sky Labs" style="width:113px;height:38px;"></a></td></tr>
        </table>
        <table role="presentation" align="right" cellpadding="0" cellspacing="0" border="0">
          <tr><td valign="middle" class="t-teal" style="padding-top:11px;white-space:nowrap;font-family:'Space Grotesk',Arial,Helvetica,sans-serif;font-size:11px;line-height:16px;font-weight:500;letter-spacing:3px;color:#2FC29C;">UPDATES</td></tr>
        </table>
      </td>
    </tr>
    <tr><td height="1" bgcolor="#22302C" class="bg-line" style="background-color:#22302C;background-image:linear-gradient(#22302C,#22302C);height:1px;font-size:0;line-height:0;">&nbsp;</td></tr>

    <!-- BANNER (title as image) -->
    <tr><td align="center" bgcolor="#0A0E0D" class="bg-night" style="background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);">
      <img class="fluid" src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/email3_hero.jpg?v=1797501914" width="600" height="340" alt="Inner Sky Labs updates: you're on the list" style="width:600px;max-width:100%;height:auto;background-color:#0A0E0D;color:#F2F5F4;font-family:Arial,Helvetica,sans-serif;font-size:16px;">
    </td></tr>

    <!-- WELCOME -->
    <tr>
      <td bgcolor="#0A0E0D" class="bg-night px" style="background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);padding:40px 20px 8px;font-family:'Space Grotesk',Arial,Helvetica,sans-serif;">
        <div class="t-star" style="margin:0 0 16px;font-size:20px;line-height:28px;font-weight:500;color:#F2F5F4;"><div class="gmail-screen" style="background-color:#0A0E0D;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0A0E0D;mix-blend-mode:difference;">Hi,</div></div></div>
        <div class="t-muted" style="margin:0;font-size:16px;line-height:26px;color:#A9B5B1;"><div class="gmail-screen" style="background-color:#0A0E0D;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0A0E0D;mix-blend-mode:difference;">Thanks for signing up. You'll hear from us when we have something worth sharing: </div></div></div>
      </td>
    </tr>

    <!-- WHAT YOU'LL HEAR ABOUT -->
    <tr>
      <td bgcolor="#0A0E0D" class="bg-night px" style="background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);padding:32px 20px 0;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td class="stack stack-center" width="33%" align="center" valign="top" style="padding:0 8px;">
              <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/email3_topic-product-news_7a2db949-91b2-4fa3-91bb-9fb60db4a0bb.png?v=1797585978" width="56" height="56" alt="" style="margin:0 auto;width:56px;height:56px;">
              <div class="t-teal" style="margin-top:12px;font-family:'Space Grotesk',Arial,Helvetica,sans-serif;font-size:11px;line-height:16px;font-weight:500;letter-spacing:2px;color:#2FC29C;">PRODUCT NEWS</div>
            </td>
            <td class="stack stack-center" width="33%" align="center" valign="top" style="padding:0 8px;">
              <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/email3_topic-safety-research_e2e4e0cc-eb89-4e6e-8772-afa7d1b8f2f4.png?v=1797585978" width="56" height="56" alt="" style="margin:0 auto;width:56px;height:56px;">
              <div class="t-teal" style="margin-top:12px;font-family:'Space Grotesk',Arial,Helvetica,sans-serif;font-size:11px;line-height:16px;font-weight:500;letter-spacing:2px;color:#2FC29C;">RESEARCH ON PHYSICAL AI SAFETY</div>
            </td>
            <td class="stack stack-center" width="33%" align="center" valign="top" style="padding:0 8px;">
              <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/email3_topic-where-next_8773bb32-e1b7-45c6-842e-c53147f0cc0f.png?v=1797585978" width="56" height="56" alt="" style="margin:0 auto;width:56px;height:56px;">
              <div class="t-teal" style="margin-top:12px;font-family:'Space Grotesk',Arial,Helvetica,sans-serif;font-size:11px;line-height:16px;font-weight:500;letter-spacing:2px;color:#2FC29C;">WHERE TO FIND US NEXT</div>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- FIRST UP: CES (title as image) -->
    <tr><td bgcolor="#0A0E0D" class="bg-night px" style="background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);padding:44px 10px 0;">
      <img class="fluid" src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/email3_first-up-ces.jpg?v=1797501914" width="536" height="210" alt="First up: CES 2027. Las Vegas, January 6–9. Booth #54844, The Venetian Expo" style="width:536px;max-width:100%;height:auto;background-color:#0A0E0D;color:#F2F5F4;font-family:Arial,Helvetica,sans-serif;font-size:16px;">
    </td></tr>
    <tr>
      <td bgcolor="#0A0E0D" class="bg-night px" style="background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);padding:22px 20px 0;font-family:'Space Grotesk',Arial,Helvetica,sans-serif;">
        <div class="t-muted" style="margin:0 0 22px;font-size:16px;line-height:26px;color:#A9B5B1;"><div class="gmail-screen" style="background-color:#0A0E0D;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0A0E0D;mix-blend-mode:difference;"> Book time with the team:</div></div></div>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#0F1513" class="bg-card" style="background-color:#0F1513;background-image:linear-gradient(#0F1513,#0F1513);">
          <tr><td width="16" height="16" align="left" valign="top" bgcolor="#0F1513" class="bg-card" style="background-color:#0F1513;background-image:linear-gradient(#0F1513,#0F1513);line-height:0;font-size:0;"><img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/email3_corner-tl.png?v=1797501914" width="16" height="16" alt="" style="width:16px;height:16px;"></td><td bgcolor="#0F1513" class="bg-card" style="background-color:#0F1513;background-image:linear-gradient(#0F1513,#0F1513);line-height:0;font-size:0;">&nbsp;</td><td width="16" height="16" align="right" valign="top" bgcolor="#0F1513" class="bg-card" style="background-color:#0F1513;background-image:linear-gradient(#0F1513,#0F1513);line-height:0;font-size:0;"><img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/email3_corner-tr.png?v=1797501914" width="16" height="16" alt="" style="width:16px;height:16px;"></td></tr>
          <tr><td width="16" bgcolor="#0F1513" class="bg-card" style="background-color:#0F1513;background-image:linear-gradient(#0F1513,#0F1513);"></td><td bgcolor="#0F1513" class="bg-card" style="background-color:#0F1513;background-image:linear-gradient(#0F1513,#0F1513);padding:4px 8px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td width="40" valign="top" bgcolor="#0F1513" class="bg-card" style="background-color:#0F1513;background-image:linear-gradient(#0F1513,#0F1513);padding:14px 0;"><img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/email3_icon-booth.png?v=1797501913" width="24" height="24" alt="" style="width:24px;height:24px;"></td>
                  <td valign="top" bgcolor="#0F1513" class="bg-card" style="background-color:#0F1513;background-image:linear-gradient(#0F1513,#0F1513);padding:14px 0;font-family:'Space Grotesk',Arial,Helvetica,sans-serif;">
                    <div class="t-teal" style="font-size:11px;line-height:14px;font-weight:500;letter-spacing:2.5px;color:#2FC29C;">BOOTH</div>
                    <div class="t-star" style="margin-top:6px;font-size:17px;line-height:24px;font-weight:500;color:#F2F5F4;"><div class="gmail-screen" style="background-color:#0F1513;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0F1513;mix-blend-mode:difference;">#54844</div></div></div>
                  </td>
                </tr><tr><td colspan="2" height="1" bgcolor="#22302C" class="bg-line" style="background-color:#22302C;background-image:linear-gradient(#22302C,#22302C);height:1px;font-size:0;line-height:0;">&nbsp;</td></tr><tr>
                  <td width="40" valign="top" bgcolor="#0F1513" class="bg-card" style="background-color:#0F1513;background-image:linear-gradient(#0F1513,#0F1513);padding:14px 0;"><img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/email3_icon-date.png?v=1797501914" width="24" height="24" alt="" style="width:24px;height:24px;"></td>
                  <td valign="top" bgcolor="#0F1513" class="bg-card" style="background-color:#0F1513;background-image:linear-gradient(#0F1513,#0F1513);padding:14px 0;font-family:'Space Grotesk',Arial,Helvetica,sans-serif;">
                    <div class="t-teal" style="font-size:11px;line-height:14px;font-weight:500;letter-spacing:2.5px;color:#2FC29C;">DATE</div>
                    <div class="t-star" style="margin-top:6px;font-size:17px;line-height:24px;font-weight:500;color:#F2F5F4;"><div class="gmail-screen" style="background-color:#0F1513;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0F1513;mix-blend-mode:difference;">January 6–9, 2027</div></div></div>
                  </td>
                </tr><tr><td colspan="2" height="1" bgcolor="#22302C" class="bg-line" style="background-color:#22302C;background-image:linear-gradient(#22302C,#22302C);height:1px;font-size:0;line-height:0;">&nbsp;</td></tr><tr>
                  <td width="40" valign="top" bgcolor="#0F1513" class="bg-card" style="background-color:#0F1513;background-image:linear-gradient(#0F1513,#0F1513);padding:14px 0;"><img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/email3_icon-location.png?v=1797501914" width="24" height="24" alt="" style="width:24px;height:24px;"></td>
                  <td valign="top" bgcolor="#0F1513" class="bg-card" style="background-color:#0F1513;background-image:linear-gradient(#0F1513,#0F1513);padding:14px 0;font-family:'Space Grotesk',Arial,Helvetica,sans-serif;">
                    <div class="t-teal" style="font-size:11px;line-height:14px;font-weight:500;letter-spacing:2.5px;color:#2FC29C;">LOCATION</div>
                    <div class="t-star" style="margin-top:6px;font-size:17px;line-height:24px;font-weight:500;color:#F2F5F4;"><div class="gmail-screen" style="background-color:#0F1513;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0F1513;mix-blend-mode:difference;">The Venetian Expo</div></div></div><div class="t-muted" style="margin-top:2px;font-size:14px;line-height:21px;color:#A9B5B1;"><div class="gmail-screen" style="background-color:#0F1513;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0F1513;mix-blend-mode:difference;">201 Sands Avenue, Las Vegas, NV 89169</div></div></div>
                  </td>
                </tr>
              </table>
            </td><td width="16" bgcolor="#0F1513" class="bg-card" style="background-color:#0F1513;background-image:linear-gradient(#0F1513,#0F1513);"></td></tr>
          <tr><td width="16" height="16" align="left" valign="bottom" bgcolor="#0F1513" class="bg-card" style="background-color:#0F1513;background-image:linear-gradient(#0F1513,#0F1513);line-height:0;font-size:0;"><img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/email3_corner-bl.png?v=1797501914" width="16" height="16" alt="" style="width:16px;height:16px;"></td><td bgcolor="#0F1513" class="bg-card" style="background-color:#0F1513;background-image:linear-gradient(#0F1513,#0F1513);line-height:0;font-size:0;">&nbsp;</td><td width="16" height="16" align="right" valign="bottom" bgcolor="#0F1513" class="bg-card" style="background-color:#0F1513;background-image:linear-gradient(#0F1513,#0F1513);line-height:0;font-size:0;"><img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/email3_corner-br.png?v=1797501914" width="16" height="16" alt="" style="width:16px;height:16px;"></td></tr>
        </table>
        <div style="height:24px;line-height:24px;font-size:0;">&nbsp;</div>
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;">
          <tr><td bgcolor="#2FC29C" class="bg-teal" style="background-color:#2FC29C;background-image:linear-gradient(#2FC29C,#2FC29C);padding:2px;border-radius:999px;">
            <a href="{booking_link}" target="_blank" class="t-star bg-night" style="display:inline-block;background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);padding:14px 20px;font-family:'Space Grotesk',Arial,Helvetica,sans-serif;font-size:15px;line-height:20px;font-weight:700;color:#F2F5F4;text-decoration:none;border-radius:999px;"><span class="gmail-screen" style="display:inline-block;background-color:#0A0E0D;mix-blend-mode:screen;"><span class="gmail-difference" style="display:inline-block;background-color:#0A0E0D;mix-blend-mode:difference;">Book time with the team&nbsp;</span></span><span class="t-teal" style="color:#2FC29C;">&rarr;</span></a>
          </td></tr></table>
      </td>
    </tr>

    <!-- SIGN-OFF -->
    <tr>
      <td bgcolor="#0A0E0D" class="bg-night px" style="background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);padding:44px 20px 40px;font-family:'Space Grotesk',Arial,Helvetica,sans-serif;">
        <div class="t-star" style="font-size:17px;line-height:26px;font-weight:500;color:#F2F5F4;"><div class="gmail-screen" style="background-color:#0A0E0D;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0A0E0D;mix-blend-mode:difference;">The Inner Sky Labs team</div></div></div>
        <div style="margin-top:4px;font-size:15px;line-height:22px;"><a href="https://innerskylabs.ai" target="_blank" class="t-teal" style="color:#2FC29C;text-decoration:none;">innerskylabs.ai</a></div>
      </td>
    </tr>

    <!-- BRAND BAND -->
    <tr><td align="center" bgcolor="#0A0E0D" class="bg-night" style="background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);">
      <img class="fluid" src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/email_3brand-line.jpg?v=1797501914" width="600" height="300" alt="The intelligence to act. The judgment to stop. CES 2027 · Booth #54844" style="width:600px;max-width:100%;height:auto;background-color:#0A0E0D;color:#F2F5F4;font-family:Arial,Helvetica,sans-serif;font-size:16px;">
    </td></tr>

    <!-- FOOTER -->
    <tr><td height="1" bgcolor="#22302C" class="bg-line" style="background-color:#22302C;background-image:linear-gradient(#22302C,#22302C);height:1px;font-size:0;line-height:0;">&nbsp;</td></tr>
    <tr>
      <td bgcolor="#0A0E0D" class="bg-night px" style="background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);padding:28px 20px 32px;font-family:'Space Grotesk',Arial,Helvetica,sans-serif;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td class="stack" valign="top" style="padding-right:16px;">
              <a href="https://innerskylabs.ai" target="_blank"><img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/email3_logo.png?v=1797501914" width="101" height="34" alt="Inner Sky Labs" style="width:101px;height:34px;"></a>
              <div class="t-muted" style="margin:12px 0 0;font-size:13px;line-height:20px;color:#A9B5B1;"><div class="gmail-screen" style="background-color:#0A0E0D;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0A0E0D;mix-blend-mode:difference;">Neuro-symbolic foundation models for physical AI.</div></div></div>
            </td>
            <td class="stack" valign="top" align="right" style="text-align:right;font-size:13px;line-height:22px;">
              <a href="https://innerskylabs.ai" target="_blank" class="t-star" style="color:#F2F5F4;text-decoration:none;"><div class="gmail-screen" style="background-color:#0A0E0D;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0A0E0D;mix-blend-mode:difference;">innerskylabs.ai</div></div></a>
            </td>
          </tr>
        </table>
        <div class="t-dim" style="margin:24px 0 0;font-size:12px;line-height:18px;color:#8A9692;"><div class="gmail-screen" style="background-color:#0A0E0D;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0A0E0D;mix-blend-mode:difference;">You're receiving this because you signed up at innerskylabs.ai.<br><a href="{unsubscribe_link}" target="_blank" class="t-dim" style="color:#8A9692;text-decoration:underline;">Unsubscribe</a> · © 2026 Inner Sky Labs</div></div></div>
      </td>
    </tr>

  </table>
  <!--[if mso]></td></tr></table><![endif]-->

</td></tr>
</table>
</body>
</html>
`;
