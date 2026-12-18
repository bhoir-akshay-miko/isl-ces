// Generated from the designed email HTML: edit the markup here, but keep every
// {placeholder} ({link}, {booking_link}, {unsubscribe_link}) and the gmail-screen / gmail-difference wrappers on all text.
// See the comment in <head> for why the wrappers are there.
export const whitePaperHtml = `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta http-equiv="X-UA-Compatible" content="IE=edge">
        <meta name="x-apple-disable-message-reformatting">
        <meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
        <!-- Declares support for both schemes so Apple Mail / iOS Mail use OUR dark styles below instead of auto-inverting. -->
        <meta name="color-scheme" content="dark">
        <meta name="supported-color-schemes" content="dark">
        <title>Your Inner Sky Labs white paper</title>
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
            Section backgrounds use one-colour gradient images, which Gmail never recolours.
            In every other client the wrappers match the #0A0E0D page, so they make no visible difference.
            Keep these wrappers on any new WHITE or GREY text, never on teal: the blend flips a colour's hue, so teal turns pink (Gmail leaves mid-tone teal alone anyway). Wrap a white button label in inline-block spans and keep its teal arrow outside them. Set the wrappers to the background colour of the cell they sit on. -->

        <style>
            body{margin:0 !important;padding:0 !important;width:100% !important;background-color:#050807}
            table{border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0}
            img{border:0;outline:none;text-decoration:none;-ms-interpolation-mode:bicubic;display:block}
            a{text-decoration:none}
        </style>

        <style>
            :root{color-scheme:dark}
            a[x-apple-data-detectors]{color:inherit !important;text-decoration:none !important;font-size:inherit !important;font-family:inherit !important;font-weight:inherit !important;line-height:inherit !important}
        </style>

        <style>
            /* 2) Apple Mail, iOS Mail, Outlook for Mac: same colours in dark mode (no auto-darkening). */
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
            /* 3) Outlook.com, Outlook iOS/Android: restore original colours after Outlook rewrites them. */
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
              .stack{display:block !important;width:100% !important;text-align:left !important;padding:0 0 14px 0 !important}
            }
        </style>
    </head>
    <body id="body" class="body bg-outer" style="margin:0;padding:0;background-color:#050807;background-image:linear-gradient(#050807,#050807);">

    <!-- Preheader -->
    <div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:#050807;opacity:0;">
    Your white paper is ready: from pilot to production, a deployment checklist and 20 questions to ask.&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;
    </div>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#050807" class="bg-outer" style="background-color:#050807;background-image:linear-gradient(#050807,#050807);">
    <tr><td align="center" bgcolor="#050807" class="bg-outer" style="background-color:#050807;background-image:linear-gradient(#050807,#050807);padding:10px 0 20px;">

      <!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" align="center"><tr><td><![endif]-->
      <table role="presentation" class="container bg-night" width="600" cellpadding="0" cellspacing="0" border="0" bgcolor="#0A0E0D" style="width:600px;max-width:600px;background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);">

        <!-- HEADER -->
        <tr>
          <td class="px bg-night" bgcolor="#0A0E0D" style="padding:10px 20px;background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);">
            <!-- Logo left, label right: two tables floated with align="left"/"right". Gmail's app
                 shrinks a 2-cell width="100%" table to its content, which glued the label to the logo. -->
            <table role="presentation" align="left" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td valign="middle"><a href="https://innerskylabs.ai" target="_blank"><img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/isl_ces_logo.png?v=1797500908" width="113" height="38" alt="Inner Sky Labs" style="width:113px;height:38px;"></a></td>
              </tr>
            </table>
            <table role="presentation" align="right" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td valign="middle" class="t-teal" style="padding-top:11px;white-space:nowrap;font-family:'Space Grotesk',Arial,Helvetica,sans-serif;font-size:11px;line-height:16px;font-weight:500;letter-spacing:3px;color:#2FC29C;">WHITE PAPER</td>
              </tr>
            </table>
          </td>
        </tr>

        <tr><td height="1" bgcolor="#22302C" class="bg-line" style="background-color:#22302C;background-image:linear-gradient(#22302C,#22302C);height:1px;font-size:0;line-height:0;">&nbsp;</td></tr>
        <!-- HERO (title as image) -->
        <tr><td align="center" bgcolor="#0A0E0D" class="bg-night" style="background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);">
          <img class="fluid" src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/hero.jpg?v=1797501591" width="600" height="340" alt="Your white paper is ready: Deploying Physical AI: A Field Guide for Business Leaders" style="width:600px;max-width:100%;height:auto;background-color:#0A0E0D;color:#F2F5F4;font-family:Arial,Helvetica,sans-serif;font-size:18px;">
        </td></tr>

        <!-- INTRO + DOWNLOAD -->
        <tr>
          <td bgcolor="#0A0E0D" class="bg-night px" style="background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);padding:20px 20px 20px;font-family:'Space Grotesk',Arial,Helvetica,sans-serif;">
            <div class="t-star" style="margin:0 0 16px;font-size:20px;line-height:28px;font-weight:500;color:#F2F5F4;"><div class="gmail-screen" style="background-color:#0A0E0D;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0A0E0D;mix-blend-mode:difference;">Hi,</div></div></div>
            <div class="t-muted" style="margin:0 0 14px;font-size:16px;line-height:26px;color:#F2F5F4;"><div class="gmail-screen" style="background-color:#0A0E0D;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0A0E0D;mix-blend-mode:difference;">Thanks for your interest in Inner Sky Labs.</div></div></div>
            <div class="t-muted" style="margin:0 0 22px;font-size:16px;line-height:26px;color:#F2F5F4;"><div class="gmail-screen" style="background-color:#0A0E0D;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0A0E0D;mix-blend-mode:difference;">Download the white paper here:</div></div></div>
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;">
              <tr><td bgcolor="#2FC29C" class="bg-teal" style="background-color:#2FC29C;background-image:linear-gradient(#2FC29C,#2FC29C);padding:2px;border-radius:999px;">
                <a href="{link}" target="_blank" class="t-star bg-night" style="display:inline-block;background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);padding:14px 20px;font-family:'Space Grotesk',Arial,Helvetica,sans-serif;font-size:15px;line-height:20px;font-weight:700;color:#F2F5F4;text-decoration:none;border-radius:999px;"><span class="gmail-screen" style="display:inline-block;background-color:#0A0E0D;"><span class="gmail-difference" style="display:inline-block;background-color:#0A0E0D;mix-blend-mode:difference;">Download the white paper&nbsp;</span></span><span class="t-teal" style="color:#2FC29C;">&rarr;</span></a>
              </td></tr></table>
          </td>
        </tr>

        <!-- WHAT'S INSIDE (title as image) -->
        <tr><td bgcolor="#0A0E0D" class="bg-night px" style="background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);padding:44px 20px 6px;">
          <img class="fluid" src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/title-inside.png?v=1797501591" width="600" height="90" alt="What's inside" style="max-width:100%;height:auto;background-color:#0A0E0D;color:#F2F5F4;font-family:Arial,Helvetica,sans-serif;font-size:18px;">
        </td></tr>
        <tr>
          <td bgcolor="#0A0E0D" class="bg-night px" style="background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);padding:6px 20px 0;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td width="56" valign="top" bgcolor="#0A0E0D" class="bg-night" style="background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);padding:14px 0 12px;"><div class="t-teal" style="font-family:'Space Grotesk',Arial,Helvetica,sans-serif;font-size:34px;line-height:40px;font-weight:400;letter-spacing:-1px;color:#2FC29C;">01</div></td>
                  <td valign="middle" bgcolor="#0A0E0D" class="bg-night t-star" style="background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);padding:14px 0 12px;font-family:'Space Grotesk',Arial,Helvetica,sans-serif;font-size:17px;line-height:25px;font-weight:500;color:#F2F5F4;"><div class="gmail-screen" style="background-color:#0A0E0D;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0A0E0D;mix-blend-mode:difference;">Why do physical AI projects never get past the pilot?</div></div></td>
                </tr>
                <tr><td colspan="2" height="1" bgcolor="#22302C" class="bg-line" style="background-color:#22302C;background-image:linear-gradient(#22302C,#22302C);height:1px;font-size:0;line-height:0;">&nbsp;</td></tr>
                <tr>
                  <td width="56" valign="top" bgcolor="#0A0E0D" class="bg-night" style="background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);padding:14px 0 12px;"><div class="t-teal" style="font-family:'Space Grotesk',Arial,Helvetica,sans-serif;font-size:34px;line-height:40px;font-weight:400;letter-spacing:-1px;color:#2FC29C;">02</div></td>
                  <td valign="middle" bgcolor="#0A0E0D" class="bg-night t-star" style="background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);padding:14px 0 12px;font-family:'Space Grotesk',Arial,Helvetica,sans-serif;font-size:17px;line-height:25px;font-weight:500;color:#F2F5F4;"><div class="gmail-screen" style="background-color:#0A0E0D;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0A0E0D;mix-blend-mode:difference;">5 steps from the pilot to production.</div></div></td>
                </tr>
                <tr><td colspan="2" height="1" bgcolor="#22302C" class="bg-line" style="background-color:#22302C;background-image:linear-gradient(#22302C,#22302C);height:1px;font-size:0;line-height:0;">&nbsp;</td></tr>
                <tr>
                  <td width="56" valign="top" bgcolor="#0A0E0D" class="bg-night" style="background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);padding:14px 0 12px;"><div class="t-teal" style="font-family:'Space Grotesk',Arial,Helvetica,sans-serif;font-size:34px;line-height:40px;font-weight:400;letter-spacing:-1px;color:#2FC29C;">03</div></td>
                  <td valign="middle" bgcolor="#0A0E0D" class="bg-night t-star" style="background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);padding:14px 0 12px;font-family:'Space Grotesk',Arial,Helvetica,sans-serif;font-size:17px;line-height:25px;font-weight:500;color:#F2F5F4;"><div class="gmail-screen" style="background-color:#0A0E0D;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0A0E0D;mix-blend-mode:difference;">Checklist: is your business ready to deploy physical AI?</div></div></td>
                </tr>
                <tr><td colspan="2" height="1" bgcolor="#22302C" class="bg-line" style="background-color:#22302C;background-image:linear-gradient(#22302C,#22302C);height:1px;font-size:0;line-height:0;">&nbsp;</td></tr>
                <tr>
                  <td width="56" valign="top" bgcolor="#0A0E0D" class="bg-night" style="background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);padding:14px 0 12px;"><div class="t-teal" style="font-family:'Space Grotesk',Arial,Helvetica,sans-serif;font-size:34px;line-height:40px;font-weight:400;letter-spacing:-1px;color:#2FC29C;">04</div></td>
                  <td valign="middle" bgcolor="#0A0E0D" class="bg-night t-star" style="background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);padding:14px 0 12px;font-family:'Space Grotesk',Arial,Helvetica,sans-serif;font-size:17px;line-height:25px;font-weight:500;color:#F2F5F4;"><div class="gmail-screen" style="background-color:#0A0E0D;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0A0E0D;mix-blend-mode:difference;">20 questions to ask before you deploy physical AI in your business.</div></div></td>
                </tr>
                <tr><td colspan="2" height="1" bgcolor="#22302C" class="bg-line" style="background-color:#22302C;background-image:linear-gradient(#22302C,#22302C);height:1px;font-size:0;line-height:0;">&nbsp;</td></tr>
                <tr>
                  <td width="56" valign="top" bgcolor="#0A0E0D" class="bg-night" style="background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);padding:14px 0 12px;"><div class="t-teal" style="font-family:'Space Grotesk',Arial,Helvetica,sans-serif;font-size:34px;line-height:40px;font-weight:400;letter-spacing:-1px;color:#2FC29C;">05</div></td>
                  <td valign="middle" bgcolor="#0A0E0D" class="bg-night t-star" style="background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);padding:14px 0 12px;font-family:'Space Grotesk',Arial,Helvetica,sans-serif;font-size:17px;line-height:25px;font-weight:500;color:#F2F5F4;"><div class="gmail-screen" style="background-color:#0A0E0D;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0A0E0D;mix-blend-mode:difference;">Why safety has to be a model, not a policy.</div></div></td>
                </tr>
                <tr><td colspan="2" height="1" bgcolor="#22302C" class="bg-line" style="background-color:#22302C;background-image:linear-gradient(#22302C,#22302C);height:1px;font-size:0;line-height:0;">&nbsp;</td></tr>
                <tr>
                  <td width="56" valign="top" bgcolor="#0A0E0D" class="bg-night" style="background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);padding:14px 0 12px;"><div class="t-teal" style="font-family:'Space Grotesk',Arial,Helvetica,sans-serif;font-size:34px;line-height:40px;font-weight:400;letter-spacing:-1px;color:#2FC29C;">06</div></td>
                  <td valign="middle" bgcolor="#0A0E0D" class="bg-night t-star" style="background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);padding:14px 0 12px;font-family:'Space Grotesk',Arial,Helvetica,sans-serif;font-size:17px;line-height:25px;font-weight:500;color:#F2F5F4;"><div class="gmail-screen" style="background-color:#0A0E0D;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0A0E0D;mix-blend-mode:difference;">How to choose your physical AI partner.</div></div></td>
                </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td bgcolor="#0A0E0D" class="bg-night px" style="background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);padding:22px 20px 0;font-family:'Space Grotesk',Arial,Helvetica,sans-serif;font-size:15px;line-height:22px;font-weight:700;">
            <a href="{link}" target="_blank" class="t-teal" style="color:#2FC29C;text-decoration:none;">Download the white paper&nbsp;&rarr;</a>
          </td>
        </tr>

        <!-- CES (title as image) -->
        <tr><td bgcolor="#0A0E0D" class="bg-night px" style="background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);padding:48px 20px 0;">
          <img class="fluid" src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/title-ces.jpg?v=1797501591" width="600" height="210" alt="At CES 2027? Las Vegas, January 6–9. Booth #54844, The Venetian Expo" style="max-width:100%;height:auto;background-color:#0A0E0D;color:#F2F5F4;font-family:Arial,Helvetica,sans-serif;font-size:18px;">
        </td></tr>
        <tr>
          <td bgcolor="#0A0E0D" class="bg-night px" style="background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);padding:22px 20px 0;font-family:'Space Grotesk',Arial,Helvetica,sans-serif;">
            <div class="t-muted" style="margin:0 0 22px;font-size:16px;line-height:26px;color:#A9B5B1;"><div class="gmail-screen" style="background-color:#0A0E0D;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0A0E0D;mix-blend-mode:difference;">Come see us at <span class="t-star" style="color:#F2F5F4;font-weight:500;">Booth #54844, The Venetian Expo</span>, or book 30 minutes with the team:</div></div></div>
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;">
              <tr><td bgcolor="#2FC29C" class="bg-teal" style="background-color:#2FC29C;background-image:linear-gradient(#2FC29C,#2FC29C);padding:2px;border-radius:999px;">
                <a href="{booking_link}" target="_blank" class="t-star bg-night" style="display:inline-block;background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);padding:14px 30px;font-family:'Space Grotesk',Arial,Helvetica,sans-serif;font-size:16px;line-height:20px;font-weight:700;color:#F2F5F4;text-decoration:none;border-radius:999px;"><span class="gmail-screen" style="display:inline-block;background-color:#0A0E0D;"><span class="gmail-difference" style="display:inline-block;background-color:#0A0E0D;mix-blend-mode:difference;">Book 30 minutes&nbsp;</span></span><span class="t-teal" style="color:#2FC29C;">&rarr;</span></a>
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
          <img class="fluid" src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/brand-line.jpg?v=1797501592" width="600" height="300" alt="The intelligence to act. The judgment to stop. CES 2027 · Booth #54844" style="width:600px;max-width:100%;height:auto;background-color:#0A0E0D;color:#C4EEDF;font-family:Arial,Helvetica,sans-serif;font-size:16px;">
        </td></tr>

        <!-- FOOTER -->
        <tr><td height="1" bgcolor="#22302C" class="bg-line" style="background-color:#22302C;background-image:linear-gradient(#22302C,#22302C);height:1px;font-size:0;line-height:0;">&nbsp;</td></tr>

        <tr>
          <td bgcolor="#0A0E0D" class="bg-night px" style="background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);padding:28px 20px 32px;font-family:'Space Grotesk',Arial,Helvetica,sans-serif;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td class="stack" valign="top" style="padding-right:16px;">
                  <a href="https://innerskylabs.ai" target="_blank"><img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/logo.png?v=1797501591" width="101" height="34" alt="Inner Sky Labs" style="width:101px;height:34px;"></a>
                  <div class="t-muted" style="margin:12px 0 0;font-size:13px;line-height:20px;color:#A9B5B1;"><div class="gmail-screen" style="background-color:#0A0E0D;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0A0E0D;mix-blend-mode:difference;">Neuro-symbolic foundation models for physical AI.</div></div></div>
                </td>
                <td class="stack" valign="top" align="right" style="text-align:right;font-size:13px;line-height:22px;">
                  <a href="https://innerskylabs.ai" target="_blank" class="t-star" style="color:#F2F5F4;text-decoration:none;"><div class="gmail-screen" style="background-color:#0A0E0D;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0A0E0D;mix-blend-mode:difference;">innerskylabs.ai</div></div></a>
                </td>
              </tr>
            </table>
            <div class="t-dim" style="margin:24px 0 0;font-size:12px;line-height:18px;color:#8A9692;"><div class="gmail-screen" style="background-color:#0A0E0D;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0A0E0D;mix-blend-mode:difference;">You're receiving this email because you requested the Inner Sky Labs white paper.<br><a href="{unsubscribe_link}" target="_blank" class="t-dim" style="color:#8A9692;text-decoration:underline;">Unsubscribe</a> · © 2026 Inner Sky Labs</div></div></div>
          </td>
        </tr>

      </table>
      <!--[if mso]></td></tr></table><![endif]-->

    </td></tr>
    </table>
    </body>
</html>
`;
