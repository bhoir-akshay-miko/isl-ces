// Generated from the designed email HTML: edit the markup here, but keep every
// {placeholder} ({first_name}, {day}, {time}) and the gmail-screen / gmail-difference wrappers on all text.
// See the comment in <head> for why the wrappers are there.
export const meetingRequestHtml = `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="x-apple-disable-message-reformatting">
<meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
<meta name="color-scheme" content="dark">
<meta name="supported-color-schemes" content="dark">
<title>Your CES 2027 meeting request is in</title>
<!--[if mso]>
<noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript>
<style>td,th,div,p,a,h1,h2,span{font-family:Arial,Helvetica,sans-serif !important;}</style>
<![endif]-->
<!-- Space Grotesk loads in Apple Mail, iOS Mail and some Android clients; everyone else gets Arial. -->
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet">
<!-- NOTE: CSS is split into several <style> blocks on purpose. Gmail drops an ENTIRE <style>
     block if it contains anything it can't parse (:root, attribute selectors, unknown
     properties...).

     GMAIL iOS/ANDROID DARK MODE: the fix is INLINE on every text wrapper, not in a <style> block:
       <div class="gmail-screen" style="background-color:#0A0E0D;mix-blend-mode:screen;">
         <div class="gmail-difference" style="background-color:#0A0E0D;mix-blend-mode:difference;">text</div></div>
     Gmail only recolours inline colours, so in dark mode it turns the text dark AND these wrapper
     backgrounds light; the difference/screen blend then flips the text back to its real colour.
     Surfaces use one-colour gradient images, which Gmail never recolours, and lines are 1px
     gradient rows or padding instead of CSS borders.
     In every other client the wrappers match the surface behind them, so they make no visible difference.
     Keep these wrappers on any new WHITE or GREY text, never on teal or mint: the blend flips a colour's hue, so teal and mint turn pink. Small labels are teal (#2FC29C) with no wrapper, which Gmail leaves alone. Wrap a white button label in inline-block spans and keep its teal arrow outside them. Set the wrappers to the colour of the surface it sits on
     (#0A0E0D for the page, #000000 inside the details card, #0F1513 inside the "change the time" box). -->
<style>
body{margin:0 !important;padding:0 !important;width:100% !important;background-color:#050807}
table{border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0}
img{border:0;outline:none;text-decoration:none;-ms-interpolation-mode:bicubic;display:block}
a{text-decoration:none}
.btn:hover{background-color:#C4EEDF !important}
</style>

<style>
:root{color-scheme:dark}
a[x-apple-data-detectors]{color:inherit !important;text-decoration:none !important;font-size:inherit !important;font-family:inherit !important;font-weight:inherit !important;line-height:inherit !important}
</style>

<style>
u + #body a{color:inherit;text-decoration:none}
</style>

<style>
@media only screen and (max-width:620px){
  .container{width:100% !important}
  .px{padding-left:20px !important;padding-right:20px !important}
  .fluid{width:100% !important;max-width:100% !important;height:auto !important}
  .inner{width:100% !important}
  .stack{display:block !important;width:100% !important;padding:0 0 18px 0 !important}
  .stack-left{text-align:left !important}
  .hide-sm{display:none !important}
  .h-sm{font-size:16px !important}
}
</style>
</head>
<body id="body" class="body" style="margin:0;padding:0;background-color:#050807;background-image:linear-gradient(#050807,#050807);">

<!-- Preheader (inbox preview text) -->
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:#050807;opacity:0;">
Booth #54844, The Venetian Expo. We'll confirm your slot within one business day.&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;
</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#050807" style="background-color:#050807;background-image:linear-gradient(#050807,#050807);">
<tr><td align="center" bgcolor="#050807" style="background-color:#050807;background-image:linear-gradient(#050807,#050807);padding:10px 0 20px;">

  <!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" align="center"><tr><td><![endif]-->
  <table role="presentation" class="container" width="600" cellpadding="0" cellspacing="0" border="0" bgcolor="#0A0E0D" style="width:600px;max-width:600px;background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);">

    <!-- ===== HEADER ===== -->
    <tr>
      <td class="px" bgcolor="#0A0E0D" style="padding:10px 20px;background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);">
        <!-- Logo left, label right: two tables floated with align="left"/"right". Gmail's app
             shrinks a 2-cell width="100%" table to its content, which glued the label to the logo. -->
        <table role="presentation" align="left" cellpadding="0" cellspacing="0" border="0">
          <tr><td valign="middle"><a href="https://innerskylabs.ai" target="_blank"><img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/isl_ces_logo.png?v=1797500908" width="113" height="38" alt="Inner Sky Labs" style="width:113px;height:38px;"></a></td></tr>
        </table>
        <table role="presentation" align="right" cellpadding="0" cellspacing="0" border="0">
          <tr><td valign="middle" style="padding-top:11px;white-space:nowrap;font-family:'Space Grotesk',Arial,Helvetica,sans-serif;font-size:11px;line-height:16px;font-weight:500;letter-spacing:3px;color:#2FC29C;">CES 2027</td></tr>
        </table>
      </td>
    </tr>
    <tr><td height="1" bgcolor="#22302C" style="background-color:#22302C;background-image:linear-gradient(#22302C,#22302C);height:1px;font-size:0;line-height:0;">&nbsp;</td></tr>

    <!-- ===== HERO ===== -->
    <tr>
      <td align="center" bgcolor="#0A0E0D" style="background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);">
        <img class="fluid" src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/isl_ces_hero.jpg?v=1797500909" width="600" height="360" alt="CES 2027 · Las Vegas · January 6–9. Your meeting request is in. Booth #54844, The Venetian Expo." style="width:600px;max-width:100%;height:auto;background-color:#0A0E0D;color:#F2F5F4;font-family:Arial,Helvetica,sans-serif;font-size:18px;">
      </td>
    </tr>

    <!-- ===== GREETING ===== -->
    <tr>
      <td class="px" bgcolor="#0A0E0D" style="padding:40px 20px 8px;background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);font-family:'Space Grotesk',Arial,Helvetica,sans-serif;">
        <div style="margin:0 0 16px;font-size:20px;line-height:28px;font-weight:500;color:#F2F5F4;"><div class="gmail-screen" style="background-color:#0A0E0D;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0A0E0D;mix-blend-mode:difference;">Hi {first_name},</div></div></div>
        <div style="margin:0 0 24px;font-size:16px;line-height:26px;color:#A9B5B1;"><div class="gmail-screen" style="background-color:#0A0E0D;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0A0E0D;mix-blend-mode:difference;">Thanks for requesting time with the Inner Sky Labs team at CES 2027. Here's what you asked for:</div></div></div>
      </td>
    </tr>

    <!-- ===== DETAILS CARD (Kavach frame corners) ===== -->
    <tr>
      <td class="px" bgcolor="#0A0E0D" style="padding:0 20px;background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);">
        <table role="presentation" class="inner" width="536" cellpadding="0" cellspacing="0" border="0" bgcolor="#000000" style="width:100%;background-color:#000000;background-image:linear-gradient(#000000,#000000);">
          <tr>
            <td width="16" height="16" style="line-height:0;font-size:0;"><img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/isl_ces_corner-tl.png?v=1797500908" width="16" height="16" alt=""></td>
            <td style="line-height:0;font-size:0;">&nbsp;</td>
            <td width="16" height="16" align="right" style="line-height:0;font-size:0;"><img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/isl_ces_corner-tr.png?v=1797500908" width="16" height="16" alt=""></td>
          </tr>
          <tr>
            <td width="16"></td>
            <td style="padding:6px 8px;font-family:'Space Grotesk',Arial,Helvetica,sans-serif;">

              <!-- Day -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td width="40" valign="top" style="padding:14px 0;"><img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/isl_ces_icon-day.png?v=1797500908" width="24" height="24" alt=""></td>
                  <td valign="top" style="padding:14px 0;">
                    <div style="font-size:11px;line-height:14px;font-weight:500;letter-spacing:2.5px;color:#2FC29C;">DAY</div>
                    <div style="margin-top:6px;font-size:18px;line-height:24px;font-weight:500;color:#F2F5F4;"><div class="gmail-screen" style="background-color:#000000;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#000000;mix-blend-mode:difference;">{day}</div></div></div>
                  </td>
                </tr>
                <tr><td colspan="2" height="1" bgcolor="#34453F" style="background-color:#34453F;background-image:linear-gradient(#34453F,#34453F);height:1px;line-height:0;font-size:0;">&nbsp;</td></tr>
                <!-- Time -->
                <tr>
                  <td width="40" valign="top" style="padding:14px 0;"><img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/isl_ces_icon-time.png?v=1797500908" width="24" height="24" alt=""></td>
                  <td valign="top" style="padding:14px 0;">
                    <div style="font-size:11px;line-height:14px;font-weight:500;letter-spacing:2.5px;color:#2FC29C;">TIME</div>
                    <div style="margin-top:6px;font-size:18px;line-height:24px;font-weight:500;color:#F2F5F4;"><div class="gmail-screen" style="background-color:#000000;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#000000;mix-blend-mode:difference;">{time} <span style="font-weight:400;color:#A9B5B1;">(Las Vegas time)</span></div></div></div>
                  </td>
                </tr>
                <tr><td colspan="2" height="1" bgcolor="#34453F" style="background-color:#34453F;background-image:linear-gradient(#34453F,#34453F);height:1px;line-height:0;font-size:0;">&nbsp;</td></tr>
                <!-- Where -->
                <tr>
                  <td width="40" valign="top" style="padding:14px 0;"><img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/isl_ces_icon-where.png?v=1797500908" width="24" height="24" alt=""></td>
                  <td valign="top" style="padding:14px 0;">
                    <div style="font-size:11px;line-height:14px;font-weight:500;letter-spacing:2.5px;color:#2FC29C;">WHERE</div>
                    <div style="margin-top:6px;font-size:18px;line-height:24px;font-weight:500;color:#F2F5F4;"><div class="gmail-screen" style="background-color:#000000;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#000000;mix-blend-mode:difference;">Booth #54844, The Venetian Expo</div></div></div>
                    <div style="margin-top:2px;font-size:15px;line-height:22px;color:#A9B5B1;"><div class="gmail-screen" style="background-color:#000000;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#000000;mix-blend-mode:difference;">201 Sands Avenue, Las Vegas, NV 89169</div></div></div>
                    <div style="margin-top:10px;font-size:14px;line-height:20px;font-weight:700;"><a href="https://www.google.com/maps/search/?api=1&amp;query=The+Venetian+Expo+201+Sands+Avenue+Las+Vegas+NV+89169" target="_blank" style="color:#2FC29C;text-decoration:none;">Get directions&nbsp;&rarr;</a></div>
                  </td>
                </tr>
              </table>

            </td>
            <td width="16"></td>
          </tr>
          <tr>
            <td width="16" height="16" valign="bottom" style="line-height:0;font-size:0;"><img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/isl_ces_corner-bl.png?v=1797500908" width="16" height="16" alt=""></td>
            <td style="line-height:0;font-size:0;">&nbsp;</td>
            <td width="16" height="16" align="right" valign="bottom" style="line-height:0;font-size:0;"><img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/isl_ces_corner-br.png?v=1797500908" width="16" height="16" alt=""></td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- ===== VENUE IMAGE ===== -->
    <tr>
      <td class="px" bgcolor="#0A0E0D" style="padding:16px 7px 0;background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);">
        <a href="https://www.google.com/maps/search/?api=1&amp;query=The+Venetian+Expo+201+Sands+Avenue+Las+Vegas+NV+89169" target="_blank">
          <img class="fluid" src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/isl_ces_venue.jpg?v=1797500908" width="600" height="230" alt="Where to find us: Booth 54844, The Venetian Expo, Las Vegas" style="max-width:100%;height:auto;background-color:#0A0E0D;color:#C4EEDF;font-family:Arial,Helvetica,sans-serif;font-size:14px;">
        </a>
      </td>
    </tr>

    <!-- ===== WHAT HAPPENS NEXT ===== -->
    <tr>
      <td class="px" bgcolor="#0A0E0D" style="padding:36px 20px 0;background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);font-family:'Space Grotesk',Arial,Helvetica,sans-serif;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td width="3" bgcolor="#2FC29C" style="background-color:#2FC29C;background-image:linear-gradient(#2FC29C,#2FC29C);width:3px;">&nbsp;</td>
            <td style="padding:2px 0 2px 18px;font-size:17px;line-height:26px;font-weight:500;color:#F2F5F4;">
              <div class="gmail-screen" style="background-color:#0A0E0D;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0A0E0D;mix-blend-mode:difference;">We'll confirm your slot within one business day.</div></div>
            </td>
          </tr>
        </table>
        <div style="margin:18px 0 0;font-size:16px;line-height:26px;color:#A9B5B1;"><div class="gmail-screen" style="background-color:#0A0E0D;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0A0E0D;mix-blend-mode:difference;">Meetings are 30 minutes, and you're welcome to bring:</div></div></div>
      </td>
    </tr>

    <!-- ===== BRING ALONG (3 columns) ===== -->
    <tr>
      <td class="px" bgcolor="#0A0E0D" style="padding:28px 20px 0;background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);font-family:'Space Grotesk',Arial,Helvetica,sans-serif;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td class="stack" width="33%" align="center" valign="top" style="padding:0 6px;">
              <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/isl_ces_bring-use-case.png?v=1797500908" width="56" height="56" alt="" style="margin:0 auto;">
              <div style="margin-top:12px;font-size:11px;line-height:16px;font-weight:500;letter-spacing:2px;color:#2FC29C;">YOUR USE CASE</div>
            </td>
            <td class="stack" width="34%" align="center" valign="top" style="padding:0 6px;">
              <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/isl_ces_bring-robot-specs.png?v=1797500907" width="56" height="56" alt="" style="margin:0 auto;">
              <div style="margin-top:12px;font-size:11px;line-height:16px;font-weight:500;letter-spacing:2px;color:#2FC29C;">YOUR ROBOT SPECS</div>
            </td>
            <td class="stack" width="33%" align="center" valign="top" style="padding:0 6px;">
              <img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/isl_ces_bring-questions.png?v=1797500908" width="56" height="56" alt="" style="margin:0 auto;">
              <div style="margin-top:12px;font-size:11px;line-height:16px;font-weight:500;letter-spacing:2px;color:#2FC29C;">YOUR QUESTIONS</div>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- ===== CHANGE THE TIME ===== -->
    <tr>
      <td class="px" bgcolor="#0A0E0D" style="padding:36px 20px 0;background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);font-family:'Space Grotesk',Arial,Helvetica,sans-serif;">
        <!-- 1px frame: a #22302C table with 1px padding instead of a CSS border -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#22302C" style="background-color:#22302C;background-image:linear-gradient(#22302C,#22302C);">
          <tr><td style="padding:1px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#0F1513" style="background-color:#0F1513;background-image:linear-gradient(#0F1513,#0F1513);">
              <tr>
                <td width="24" valign="middle" style="padding:16px 0 16px 18px;"><img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/isl_ces_icon-reply.png?v=1797500908" width="24" height="24" alt=""></td>
                <td valign="middle" style="padding:16px 18px 16px 14px;font-size:15px;line-height:22px;color:#F2F5F4;"><div class="gmail-screen" style="background-color:#0F1513;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0F1513;mix-blend-mode:difference;">If you need to change the time, reply to this email.</div></div></td>
              </tr>
            </table>
          </td></tr>
        </table>
      </td>
    </tr>

    <!-- ===== SIGN-OFF ===== -->
    <tr>
      <td class="px" bgcolor="#0A0E0D" style="padding:36px 20px 36px;background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);font-family:'Space Grotesk',Arial,Helvetica,sans-serif;">
        <div style="margin:0;font-size:16px;line-height:26px;color:#A9B5B1;"><div class="gmail-screen" style="background-color:#0A0E0D;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0A0E0D;mix-blend-mode:difference;">See you in Vegas,</div></div></div>
        <div style="margin:4px 0 0;font-size:17px;line-height:26px;font-weight:500;color:#F2F5F4;"><div class="gmail-screen" style="background-color:#0A0E0D;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0A0E0D;mix-blend-mode:difference;">The Inner Sky Labs team</div></div></div>
        <div style="margin:4px 0 0;font-size:15px;line-height:22px;"><a href="https://innerskylabs.ai" target="_blank" style="color:#2FC29C;text-decoration:none;">innerskylabs.ai</a></div>
      </td>
    </tr>

    <!-- ===== BRAND BAND ===== -->
    <tr>
      <td align="center" bgcolor="#0A0E0D" style="background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);">
        <img class="fluid" src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/isl_ces_brand-line.jpg?v=1797500909" width="600" height="300" alt="The intelligence to act. The judgment to stop. CES 2027 · Booth #54844" style="width:600px;max-width:100%;height:auto;background-color:#0A0E0D;color:#C4EEDF;font-family:Arial,Helvetica,sans-serif;font-size:16px;">
      </td>
    </tr>

    <!-- ===== FOOTER ===== -->
    <tr><td height="1" bgcolor="#22302C" style="background-color:#22302C;background-image:linear-gradient(#22302C,#22302C);height:1px;font-size:0;line-height:0;">&nbsp;</td></tr>
    <tr>
      <td class="px" bgcolor="#0A0E0D" style="padding:28px 20px 32px;background-color:#0A0E0D;background-image:linear-gradient(#0A0E0D,#0A0E0D);font-family:'Space Grotesk',Arial,Helvetica,sans-serif;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td class="stack" valign="top" style="padding-right:16px;">
              <a href="https://innerskylabs.ai" target="_blank"><img src="https://cdn.shopify.com/s/files/1/0685/0383/0762/files/isl_ces_logo.png?v=1797500908" width="101" height="34" alt="Inner Sky Labs" style="width:101px;height:34px;"></a>
              <div style="margin:12px 0 0;font-size:13px;line-height:20px;color:#A9B5B1;"><div class="gmail-screen" style="background-color:#0A0E0D;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0A0E0D;mix-blend-mode:difference;">Neuro-symbolic foundation models for physical AI.</div></div></div>
            </td>
            <td class="stack stack-left" valign="top" align="right" style="text-align:right;font-size:13px;line-height:22px;">
              <a href="https://innerskylabs.ai" target="_blank" style="color:#F2F5F4;text-decoration:none;"><div class="gmail-screen" style="background-color:#0A0E0D;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0A0E0D;mix-blend-mode:difference;">innerskylabs.ai</div></div></a>
            </td>
          </tr>
        </table>
        <div style="margin:24px 0 0;font-size:12px;line-height:18px;color:#8A9692;"><div class="gmail-screen" style="background-color:#0A0E0D;mix-blend-mode:screen;"><div class="gmail-difference" style="background-color:#0A0E0D;mix-blend-mode:difference;">You're receiving this email because you requested a meeting with Inner Sky Labs at CES 2027.<br>© 2026 Inner Sky Labs</div></div></div>
      </td>
    </tr>

  </table>
  <!--[if mso]></td></tr></table><![endif]-->

</td></tr>
</table>
</body>
</html>
`;
