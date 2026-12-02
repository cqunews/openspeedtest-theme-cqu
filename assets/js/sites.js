var speedtestSite = (function () {
  var sites = [
    { label: "公网", url: "https://campus.cqu.edu.cn/society/jzt/speedtest/" },
    { label: "IPv4 内网", url: "http://10.236.150.13/speedtest/" },
    { label: "IPv6 内网", url: "http://[2001:da8:c800:d000::1:22c2]/speedtest/" }
  ];

  var hostname = window.location.hostname.toLowerCase().replace(/\.$/, "");
  var currentIndex = sites.findIndex(function (site) {
    return new URL(site.url).hostname === hostname;
  });
  var current = sites[currentIndex];
  var title = current ? "校园" + current.label + "测速" : "校园网络测速";
  if (current && currentIndex !== 1) {
    sites.splice(currentIndex, 1);
    sites.splice(1, 0, current);
  }

  function updateTitles(root) {
    root.querySelectorAll("[data-site-title]").forEach(function (element) {
      element.textContent = title;
    });
  }

  document.title = title;
  updateTitles(document);
  var frame = document.getElementById("speedtest-frame");
  if (frame) {
    frame.title = title;
  }

  function mount(panel) {
    updateTitles(panel);
    var frame = window.frameElement;
    var inHostedFrame = frame && frame.id === "speedtest-frame";
    panel.querySelectorAll(".site-switch").forEach(function (nav) {
      sites.forEach(function (site) {
        var isCurrent = site === current;
        var item = document.createElement(isCurrent ? "span" : "a");
        item.textContent = site.label;
        if (isCurrent) {
          item.setAttribute("aria-current", "page");
        } else {
          item.href = site.url;
          if (inHostedFrame) item.target = "_top";
        }
        nav.appendChild(item);
      });
    });
  }

  return { mount: mount };
})();
