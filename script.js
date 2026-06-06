(function () {
  "use strict";

  const quotes = [
    { text: "Common sense is the quiet voice that keeps life simple.", source: "Common Sense City" },
    { text: "Do what helps, drop what distracts, and keep your word.", source: "Common Sense City" },
    { text: "A clear mind often begins with a clean first step.", source: "Common Sense City" },
    { text: "The best plan is the one you can actually follow today.", source: "Common Sense City" },
    { text: "Small responsibilities handled early become large worries avoided later.", source: "Common Sense City" },
    { text: "Listen long enough to understand, then speak plainly enough to help.", source: "Common Sense City" },
    { text: "Good judgment grows when pride makes room for facts.", source: "Common Sense City" },
    { text: "Spend less energy proving a point and more energy solving the problem.", source: "Common Sense City" },
    { text: "Keep promises small, honest, and finished.", source: "Common Sense City" },
    { text: "A little preparation is cheaper than a lot of repair.", source: "Common Sense City" },
    { text: "Be kind, be direct, and do the next right thing.", source: "Common Sense City" },
    { text: "When life gets noisy, return to what you know is true.", source: "Common Sense City" },
    { text: "The easiest mistake to fix is the one you admit early.", source: "Common Sense City" },
    { text: "Steady effort beats dramatic intention.", source: "Common Sense City" },
    { text: "You do not need a perfect day to make a useful choice.", source: "Common Sense City" },
    { text: "The secret of getting ahead is getting started.", source: "Mark Twain" },
    { text: "Well done is better than well said.", source: "Benjamin Franklin" },
    { text: "Do what you can, with what you have, where you are.", source: "Theodore Roosevelt" },
    { text: "It always seems impossible until it is done.", source: "Nelson Mandela" },
    { text: "The future depends on what you do today.", source: "Mahatma Gandhi" },
    { text: "Act as if what you do makes a difference. It does.", source: "William James" },
    { text: "The only way to do great work is to love what you do.", source: "Steve Jobs" },
    { text: "Quality is not an act, it is a habit.", source: "Often attributed to Aristotle" },
    { text: "In the middle of difficulty lies opportunity.", source: "Often attributed to Albert Einstein" },
    { text: "Lost time is never found again.", source: "Benjamin Franklin" },
    { text: "An ounce of prevention is worth a pound of cure.", source: "Benjamin Franklin" },
    { text: "Never confuse motion with action.", source: "Benjamin Franklin" },
    { text: "The journey of a thousand miles begins with one step.", source: "Lao Tzu" },
    { text: "No act of kindness, no matter how small, is ever wasted.", source: "Aesop" },
    { text: "Make each day your masterpiece.", source: "John Wooden" },
    { text: "Success is the sum of small efforts, repeated day in and day out.", source: "Robert Collier" },
    { text: "The time is always right to do what is right.", source: "Martin Luther King Jr." },
    { text: "What you do every day matters more than what you do once in a while.", source: "Common Sense City" },
    { text: "Clarity is kind to everyone in the room.", source: "Common Sense City" },
    { text: "Measure twice, speak once, and leave people better than you found them.", source: "Common Sense City" }
  ];

  const quoteText = document.getElementById("quote-text");
  const quoteSource = document.getElementById("quote-source");
  const quoteDate = document.getElementById("quote-date");
  const year = document.getElementById("year");
  const copyStatus = document.getElementById("copy-status");
  const shareButtons = document.querySelectorAll("[data-share]");

  const today = new Date();
  const dayKey = getLocalDayKey(today);
  const selectedQuote = quotes[dayKey % quotes.length];
  const pageUrl = "https://commonsensecity.com/";

  quoteText.textContent = selectedQuote.text;
  quoteSource.textContent = selectedQuote.source || "Common Sense City";
  quoteDate.textContent = today.toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  });
  year.textContent = today.getFullYear();

  shareButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      shareQuote(button.dataset.share);
    });
  });

  function getLocalDayKey(date) {
    const start = new Date(date.getFullYear(), 0, 0);
    const difference = date - start + (start.getTimezoneOffset() - date.getTimezoneOffset()) * 60000;
    return Math.floor(difference / 86400000);
  }

  function shareQuote(platform) {
    const shareText = '"' + selectedQuote.text + '" - ' + (selectedQuote.source || "Common Sense City");
    const encodedUrl = encodeURIComponent(pageUrl);
    const encodedText = encodeURIComponent(shareText);
    let shareUrl = "";

    if (platform === "facebook") {
      shareUrl = "https://www.facebook.com/sharer/sharer.php?u=" + encodedUrl;
    }

    if (platform === "twitter") {
      shareUrl = "https://twitter.com/intent/tweet?text=" + encodedText + "&url=" + encodedUrl;
    }

    if (platform === "linkedin") {
      shareUrl = "https://www.linkedin.com/sharing/share-offsite/?url=" + encodedUrl;
    }

    if (platform === "copy") {
      trackQuoteShare("copy");
      copyLink(shareText + " " + pageUrl);
      return;
    }

    if (shareUrl) {
      trackQuoteShare(platform);
      window.open(shareUrl, "_blank", "noopener,noreferrer,width=720,height=560");
    }
  }

  function copyLink(text) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(showCopySuccess).catch(copyWithFallback);
      return;
    }

    copyWithFallback();

    function copyWithFallback() {
      const textArea = document.createElement("textarea");
      textArea.value = text;
      textArea.setAttribute("readonly", "");
      textArea.style.position = "absolute";
      textArea.style.left = "-9999px";
      document.body.appendChild(textArea);
      textArea.select();

      try {
        document.execCommand("copy");
        showCopySuccess();
      } catch (error) {
        copyStatus.textContent = "Copy failed. Please copy the address from your browser.";
      }

      document.body.removeChild(textArea);
    }
  }

  function showCopySuccess() {
    copyStatus.textContent = "Today's quote link copied.";
    setTimeout(function () {
      copyStatus.textContent = "";
    }, 3000);
  }

  function trackQuoteShare(platform) {
    if (typeof window.trackSiteEvent !== "function") {
      return;
    }

    window.trackSiteEvent("share_quote", {
      share_platform: platform,
      quote_source: selectedQuote.source || "Common Sense City"
    });
  }
})();
