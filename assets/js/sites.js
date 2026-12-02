var speedtestSite = (function () {
  var sites = [
    { label: "公网", url: "https://campus.cqu.edu.cn/society/jzt/speedtest/" },
    { label: "IPv4 内网", url: "http://10.236.150.13/speedtest/" },
    { label: "IPv6 内网", url: "http://[2001:da8:c800:d000::1:22c2]/speedtest/" }
  ];
  var current = sites.find(function (site) {
    return new URL(site.url).hostname === window.location.hostname;
  });
  var title = current ? "校园" + current.label + "测速" : "校园网络测速";

  document.title = title;
  document.querySelectorAll("[data-site-title]").forEach(function (element) {
    element.textContent = title;
  });
  var frame = document.getElementById("speedtest-frame");
  if (frame) {
    frame.title = title;
  }

  function mount(panel) {
    panel.querySelectorAll("[data-site-title]").forEach(function (element) {
      element.textContent = title;
    });
    var frame = window.frameElement;
    var inHostedFrame = frame && frame.id === "speedtest-frame";
    panel.querySelectorAll(".site-switch").forEach(function (nav) {
      sites.forEach(function (site) {
        if (site === current) return;
        var link = document.createElement("a");
        link.href = site.url;
        link.textContent = site.label;
        if (inHostedFrame) link.target = "_top";
        nav.appendChild(link);
      });
    });
  }

  return { mount: mount };
})();
