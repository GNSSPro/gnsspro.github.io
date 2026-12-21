(function () {
  const STORAGE_KEY = "gnsspro_lang";

  const resources = {
    zh: {
      meta_title: "GNSS Pro — 免费无广告、隐私优先的 GNSS 定位与 3D 轨道工具",
      meta_description:
        "GNSS Pro 是一款免费、无广告、零位置上传的 HarmonyOS 与 iOS 专业 GNSS 定位与轨道工具，支持 134 个大地基准面、EGM2008 高程模型、真实比例 3D CelesTrak 卫星轨道预测与离线航点导航。",
      meta_keywords:
        "GNSS Pro,北斗定位,GPS定位,星图,卫星轨道,3D地球,坐标转换,UTM,MGRS,USNG,Maidenhead,EGM2008,大地基准面,罗盘,航点导航,GPX,免费,无广告,离线隐私,CelesTrak,HarmonyOS,鸿蒙,iOS",
      nav_features: "功能特性",
      nav_guide: "使用说明",
      nav_privacy: "隐私政策",
      nav_contact: "联系我们",
      hero_badge: "HarmonyOS · iOS · 隐私优先 · 本地离线计算",
      hero_title: "精密定位，尽在掌握",
      hero_subtitle:
        "专为户外探索、野外测绘与天文观测打造的暗色仪器风格 GNSS 工具。集成 134 个大地基准面、EGM2008 水准面模型与基于 CelesTrak 星历的真实比例 3D 卫星轨道。",
      download_harmony_sub: "HarmonyOS · 已上架",
      download_harmony_title: "华为应用市场下载",
      download_ios_sub: "iOS · App Store",
      download_ios_status: "审核中",
      download_ios_title: "即将上架",
      hero_cta_guide: "快速使用说明",
      hero_cta_privacy: "阅读隐私政策",
      hero_meta_1: "134 大地基准面",
      hero_meta_2: "EGM2008 5′ 高程",
      hero_meta_3: "真实比例 3D 轨道",
      hero_meta_4: "零位置上传",
      features_eyebrow: "CAPABILITIES",
      features_title: "核心能力",
      features_desc: "从精准坐标换算到离线星历预测，所有核心运算均在您的设备本地完成。",
      feat_1_title: "实时定位与专业坐标",
      feat_1_desc:
        "支持十进制度、度分、度分秒、UTM、MGRS、USNG 与 Maidenhead 七种显示格式，覆盖 134 个大地基准面与 EGM2008 5′ 大地水准面高程参考。",
      feat_2_title: "CelesTrak 真实 3D 轨道",
      feat_2_desc:
        "内置星历快照并支持手动联网更新。以真实地球半径比例在 3D 地球上绘制北斗、GPS、Galileo、GLONASS、QZSS 与 SBAS 闭合轨道环，支持点击查看卫星详情。",
      feat_3_title: "罗盘、太阳与航点导航",
      feat_3_desc:
        "提供磁北/真北切换、度/密位双单位与平滑阻尼控制；内置本地日出日落及太阳方位角计算，并支持 GPX/JSON 航点导入导出与 Vincenty 测地线导航。",
      feat_4_title: "隐私优先的位置分享",
      feat_4_desc:
        "一键分享坐标快照、GPX 单点文件以及 Apple、Google、OpenStreetMap、高德、百度、腾讯 6 种 WGS84 HTTPS 地图链接；纯离线自动按国内外区域置顶常用地图。",
      guide_eyebrow: "QUICK GUIDE",
      guide_title: "简单使用说明",
      guide_desc: "只需四步，即可完成户外定位、轨道查看与坐标分享。",
      step_1_title: "首次启动与定位授权",
      step_1_desc:
        "首次打开应用请阅读并同意隐私声明，随后按系统提示授予“使用 App 期间”精确定位权限，位置与罗盘数据即可开始实时刷新。",
      step_2_title: "点击信息卡片自定义显示",
      step_2_desc:
        "在位置、罗盘与时间页面，点击任意数据卡片即可打开设置弹窗，切换坐标格式、小数位数、大地基准面、海拔/精度/速度单位、北向基准或 12/24 小时制。",
      step_3_title: "星图与 3D 轨道操作",
      step_3_desc:
        "在星图页右上角切换 2D 极坐标与 3D 地球视图。3D 模式下支持单指拖拽旋转、双指捏合缩放、点击卫星图标查看轨道参数，以及在下方卡片手动更新 CelesTrak 星历。",
      step_4_title: "坐标转换、航点与分享",
      step_4_desc:
        "通过坐标转换页在 WGS84 经纬度、UTM 与 MGRS 间互转；使用航点页管理 GPX/JSON 标点并发起离线方向指引；点击顶部“分享”图标生成地图链接或 GPX 文件。",
      guide_notice_title: "关于星图数据的说明：",
      guide_notice_body:
        "由于 iOS 系统接口（CoreLocation）不开放底层原始卫星信噪比（C/N0）与 NMEA 报文，应用内星图基于 CelesTrak 公开星历在本地离线推算理论可见卫星几何位置，属于轨道预测数据，而非实时接收机实测信号。",
      privacy_eyebrow: "PRIVACY POLICY",
      privacy_title: "隐私政策",
      privacy_desc: "GNSS Pro 坚持最小化数据原则：我们不运营用户账号服务器，也不收集、出售或上传您的实时位置。",
      policy_effective: "生效与更新日期：2026-12-21（修订 2）",
      policy_app: "适用应用：GNSS Pro（iOS）",
      policy_1_title: "1. 本地处理与数据存储",
      policy_1_p1:
        "应用请求定位与方向/罗盘（CoreLocation）以及气压计/运动与健身（CoreMotion，CMAltimeter）权限，仅用于在设备本地实时计算并展示坐标、海拔、气压与气压估算海拔、速度、精度、方位、太阳位置及航点指引。",
      policy_1_li_1: "您的位置轨迹、航点数据、精度评估记录、气压校准值（参考海平面气压 QNH）、偏好设置与诊断日志均仅保存在您的设备本地沙盒内。",
      policy_1_li_2: "我们不会将您的位置信息、设备标识符或使用行为上传至开发者服务器，也没有集成第三方广告或行为统计 SDK。",
      policy_2_title: "2. 仅在您主动触发时发生的联网行为",
      policy_2_p1: "除以下由您明确操作触发的请求外，应用可完全离线使用：",
      policy_2_li_1:
        "更新卫星星历：当您点击“更新星历”时，应用仅向 CelesTrak（https://celestrak.org）拉取公开的 GNSS 轨道根数 JSON 文件，绝不附带或上传您的任何坐标或身份信息。",
      policy_2_li_2:
        "查询附近地址：当您在分享页主动确认“查询并分享”时，系统地理编码服务（Apple CLGeocoder）会使用当前坐标查询参考地址，该请求遵循 Apple 隐私条款。",
      policy_2_li_3:
        "打开外部链接：当您点击隐私政策或开源许可链接时，应用会通过系统 SFSafariViewController 打开对应网页。",
      policy_3_title: "3. 分享与导出",
      policy_3_p1:
        "当您通过系统分享面板分享坐标文本、地图链接（Apple、Google、OpenStreetMap、高德、百度、腾讯）或导出 GPX/JSON/CSV 文件时，所选数据将直接交给您指定的接收应用或服务。分享内容可能包含精确经纬度，请在分享前自行确认接收方。",
      policy_4_title: "4. 权限控制与数据删除",
      policy_4_p1:
        "您可以随时在 iOS“设置 → 隐私与安全性 → 定位服务”中关闭或收回定位权限，在“设置 → 隐私与安全性 → 运动与健身”中关闭气压计权限；也可以在应用内删除航点或记录，或通过卸载应用彻底清除所有本地保存的数据与缓存。",
      policy_5_title: "5. 政策更新与联系我们",
      policy_5_p1:
        "如本隐私政策有重大更新，我们会更新本页面的修订日期，并在应用内提示您重新查阅与确认。如对隐私保护有任何疑问，请通过下方邮箱联系我们。",
      contact_title: "需要帮助或有建议？",
      contact_desc: "欢迎反馈问题、提出功能建议，或咨询隐私与数据相关事宜。",
      privacy_summary_title: "隐私优先 · 零位置上传",
      privacy_read_full: "查看完整隐私政策 →",
      privacy_back_home: "← 返回首页",
      privacy_meta_title: "隐私政策 — GNSS Pro",
      footer_home: "首页",
      footer_rights: "© 2026 GNSS Pro. 保留所有权利。",
      footer_guide: "使用说明",
      footer_privacy: "隐私政策",
      footer_contact: "联系邮箱"
    },
    en: {
      meta_title: "GNSS Pro — Free, Ad-Free & Private GNSS & 3D Orbit Tool",
      meta_description:
        "GNSS Pro is a free, ad-free, privacy-first HarmonyOS & iOS positioning and satellite orbit utility featuring 134 geodetic datums, EGM2008 geoid elevation, true-scale 3D CelesTrak orbits, and offline waypoint navigation.",
      meta_keywords:
        "GNSS Pro,GPS Status,BeiDou,Galileo,GLONASS,UTM,MGRS,USNG,Maidenhead,Datum,EGM2008,Sky Plot,3D Satellite Orbits,CelesTrak,Compass,Waypoint,GPX,Free,Ad-Free,Private,Offline,HarmonyOS,iOS",
      nav_features: "Features",
      nav_guide: "User Guide",
      nav_privacy: "Privacy Policy",
      nav_contact: "Contact",
      hero_badge: "HarmonyOS · iOS · Privacy First · On-Device Processing",
      hero_title: "Precision Positioning, Built for Clarity",
      hero_subtitle:
        "A dark instrument-style GNSS utility designed for outdoor exploration, field surveying, and astronomy. Includes 134 datums, EGM2008 geoid model, and true-scale 3D satellite orbits powered by CelesTrak ephemeris.",
      download_harmony_sub: "HarmonyOS · Available Now",
      download_harmony_title: "Huawei AppGallery",
      download_ios_sub: "iOS · App Store",
      download_ios_status: "In Review",
      download_ios_title: "Coming Soon",
      hero_cta_guide: "Quick User Guide",
      hero_cta_privacy: "Privacy Policy",
      hero_meta_1: "134 Datums",
      hero_meta_2: "EGM2008 5′ Geoid",
      hero_meta_3: "True-Scale 3D Orbits",
      hero_meta_4: "Zero Location Upload",
      features_eyebrow: "CAPABILITIES",
      features_title: "Core Features",
      features_desc: "From datum conversion to offline orbital propagation, every core calculation runs locally on your device.",
      feat_1_title: "Live Positioning & Formats",
      feat_1_desc:
        "Supports Decimal Degrees, DM, DMS, UTM, MGRS, USNG, and Maidenhead across 134 geodetic datums with EGM2008 5′ geoid undulation reference.",
      feat_2_title: "True-Scale 3D CelesTrak Orbits",
      feat_2_desc:
        "Ships with an offline ephemeris snapshot and manual update. Renders closed orbital rings for BeiDou, GPS, Galileo, GLONASS, QZSS, and SBAS at true Earth-radius scale with tap-to-inspect satellite details.",
      feat_3_title: "Compass, Sun & Waypoints",
      feat_3_desc:
        "Switch between magnetic/true north, degrees/mils, and damping response. Includes offline sunrise/sunset and solar azimuth calculations, GPX/JSON waypoints, and Vincenty geodesic pointing.",
      feat_4_title: "Privacy-First Sharing",
      feat_4_desc:
        "Share coordinate snapshots, single-point GPX files, and WGS84 HTTPS links for Apple, Google, OpenStreetMap, Amap, Baidu, and Tencent Maps — automatically ordered offline by region.",
      guide_eyebrow: "QUICK GUIDE",
      guide_title: "Quick User Guide",
      guide_desc: "Four straightforward steps to start positioning, inspecting orbits, and sharing coordinates.",
      step_1_title: "Launch & Grant Location",
      step_1_desc:
        "Review and accept the privacy statement on first launch, then allow Precise Location access while using the app to stream live coordinates and compass readings.",
      step_2_title: "Tap Any Card to Customize",
      step_2_desc:
        "On the Position, Compass, and Time tabs, tap any metric card to adjust coordinate format, precision, datum, altitude/accuracy/speed units, north reference, or 12/24-hour clock format.",
      step_3_title: "Explore the 2D / 3D Sky Plot",
      step_3_desc:
        "Switch between the 2D polar plot and the 3D globe in the Sky tab. Drag to orbit, pinch to zoom, tap any satellite marker to inspect its parameters, and manually update CelesTrak ephemeris from the status card.",
      step_4_title: "Convert, Save & Share",
      step_4_desc:
        "Use the Coordinate Converter for WGS84/UTM/MGRS conversions, manage GPX/JSON waypoints for offline bearing guidance, and tap Share to generate map links or GPX files.",
      guide_notice_title: "About Sky Plot Data: ",
      guide_notice_body:
        "Because Apple's CoreLocation framework does not expose raw GNSS C/N0 signal strengths or NMEA sentences, the sky plot performs offline orbital prediction from public CelesTrak ephemeris data. Positions shown are theoretical predictions rather than measured receiver signals.",
      privacy_eyebrow: "PRIVACY POLICY",
      privacy_title: "Privacy Policy",
      privacy_desc:
        "GNSS Pro follows a strict data-minimization principle: we operate no user account servers and never collect, sell, or upload your live location.",
      policy_effective: "Effective & Updated: 2026-12-21 (Rev. 2)",
      policy_app: "Applies to: GNSS Pro (iOS)",
      policy_1_title: "1. On-Device Processing & Storage",
      policy_1_p1:
        "Location and heading/compass (CoreLocation) as well as barometer / Motion & Fitness (CoreMotion, CMAltimeter) permissions are used exclusively on your device to calculate and display coordinates, altitude, atmospheric pressure and barometric altitude, speed, accuracy, heading, solar geometry, and waypoint bearings.",
      policy_1_li_1:
        "Your location history, waypoints, accuracy evaluations, barometric calibration (reference sea-level pressure QNH), display preferences, and diagnostic logs stay strictly inside your device's local app sandbox.",
      policy_1_li_2:
        "We do not transmit your location, device identifiers, or usage analytics to developer servers, and the app contains zero third-party ad or tracking SDKs.",
      policy_2_title: "2. Optional Network Actions Triggered by You",
      policy_2_p1: "The app works offline except for these explicit, user-initiated actions:",
      policy_2_li_1:
        "Ephemeris Update: When you tap “Update Ephemeris”, the app fetches public GNSS orbital element JSON data from CelesTrak (https://celestrak.org). No coordinates or personal identifiers are ever sent.",
      policy_2_li_2:
        "Nearby Address Lookup: Only after you explicitly confirm in the Share sheet does Apple's system geocoder (CLGeocoder) use the selected coordinate to look up an approximate address, subject to Apple's privacy terms.",
      policy_2_li_3:
        "External Links: Opening this Privacy Policy or open-source license links displays the webpage via SFSafariViewController.",
      policy_3_title: "3. Sharing & Exports",
      policy_3_p1:
        "When you share text snapshots, map links (Apple, Google, OpenStreetMap, Amap, Baidu, Tencent), or export GPX/JSON/CSV files via the system Share Sheet, the selected data is handed directly to the app or service you choose. Please review recipients before sharing precise coordinates.",
      policy_4_title: "4. Permissions & Deleting Your Data",
      policy_4_p1:
        "You may revoke location permissions anytime in iOS Settings → Privacy & Security → Location Services, and disable barometer access in Settings → Privacy & Security → Motion & Fitness. You can delete waypoints and records inside the app, or uninstall the app to permanently remove all locally stored data and caches.",
      policy_5_title: "5. Changes & Contact",
      policy_5_p1:
        "If this Privacy Policy changes materially, we will update the revision date on this page and prompt you to review it in the app. For any privacy questions, please reach out via the email below.",
      contact_title: "Questions or Feedback?",
      contact_desc: "Reach out for bug reports, feature ideas, or privacy inquiries.",
      privacy_summary_title: "Privacy First · Zero Location Uploads",
      privacy_read_full: "Read Full Privacy Policy →",
      privacy_back_home: "← Back to Home",
      privacy_meta_title: "Privacy Policy — GNSS Pro",
      footer_home: "Home",
      footer_rights: "© 2026 GNSS Pro. All rights reserved.",
      footer_guide: "User Guide",
      footer_privacy: "Privacy Policy",
      footer_contact: "Email"
    }
  };

  function detectInitialLang() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "zh" || saved === "en") return saved;
    } catch (_) {}
    const browserLang = (navigator.language || navigator.userLanguage || "en").toLowerCase();
    return browserLang.startsWith("zh") ? "zh" : "en";
  }

  function applyLanguage(lang) {
    const dict = resources[lang] || resources.en;
    const isPrivacyPage = document.documentElement.getAttribute("data-page") === "privacy";
    const resolvedTitle = isPrivacyPage ? dict.privacy_meta_title : dict.meta_title;
    const resolvedDesc = isPrivacyPage ? dict.privacy_desc : dict.meta_description;
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : "en";
    document.title = resolvedTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", resolvedDesc);
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords && dict.meta_keywords) metaKeywords.setAttribute("content", dict.meta_keywords);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", resolvedTitle);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", resolvedDesc);
    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute("content", resolvedTitle);
    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute("content", resolvedDesc);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyLanguage(detectInitialLang());
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.getAttribute("data-lang");
        if (lang === "zh" || lang === "en") {
          applyLanguage(lang);
        }
      });
    });
  });
})();
