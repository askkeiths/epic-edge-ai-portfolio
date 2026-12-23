(function () {
  var piecesEl = document.querySelector("#pieces");
  var hoursEl = document.querySelector("#hours");
  var channelsEl = document.querySelector("#channels");
  var rateEl = document.querySelector("#rate");
  var copyBtn = document.querySelector("#copy-summary");
  var copyStatus = document.querySelector("#copy-status");

  function money(value) {
    return "$" + Math.round(value).toLocaleString("en-US");
  }

  function hours(value) {
    return (Math.round(value * 10) / 10).toFixed(1);
  }

  function currentInputs() {
    return {
      pieces: Number(piecesEl.value),
      hoursPerPiece: Number(hoursEl.value),
      channels: Number(channelsEl.value),
      rate: Number(rateEl.value)
    };
  }

  function calculate(input) {
    var createHours = input.pieces * input.hoursPerPiece;
    var adaptHoursNow = input.pieces * Math.max(input.channels - 1, 0) * (input.hoursPerPiece * 0.35);
    var currentWeekly = createHours + adaptHoursNow;

    var workflowCreate = createHours * 0.75;
    var workflowAdapt = input.pieces * Math.max(input.channels - 1, 0) * 0.35;
    var workflowWeekly = workflowCreate + workflowAdapt;

    var savedWeekly = Math.max(currentWeekly - workflowWeekly, 0);
    var savedMonthly = savedWeekly * 4.3;
    var published = input.pieces * input.channels;
    var multiplier = input.pieces === 0 ? 0 : published / input.pieces;

    return {
      currentWeekly: currentWeekly,
      workflowWeekly: workflowWeekly,
      savedWeekly: savedWeekly,
      savedMonthly: savedMonthly,
      published: published,
      multiplier: multiplier,
      valueWeekly: savedWeekly * input.rate,
      valueMonthly: savedMonthly * input.rate
    };
  }

  function planFor(input, result) {
    var steps = [
      "Pick " + input.pieces + " core piece" + (input.pieces === 1 ? "" : "s") + " each week and finish those before adapting anything.",
      "Turn each core piece into " + input.channels + " channel version" + (input.channels === 1 ? "" : "s") + ", changing the opening and the next step instead of rewriting from scratch.",
      "Keep a short review pass for facts, names, and anything you would not want published unchecked.",
      "Save the prompts or outlines that worked so next week starts from a draft, not a blank page."
    ];

    if (result.savedWeekly < 1) {
      steps.unshift("Your current load is already light. A simple checklist may help more than a bigger system.");
    }

    return steps;
  }

  function summaryText(input, result, steps) {
    return [
      "Content Repurposing & Time-Saved Workflow Calculator — Demo Tool",
      "Demonstration estimate only. Not a guarantee of time or income saved.",
      "",
      "Inputs",
      "- Weekly pieces created: " + input.pieces,
      "- Hours spent per piece: " + input.hoursPerPiece,
      "- Channels posted to: " + input.channels,
      "- Hourly value used for the estimate: $" + input.rate,
      "",
      "Results",
      "- Current weekly hours: " + hours(result.currentWeekly),
      "- Workflow weekly hours: " + hours(result.workflowWeekly),
      "- Hours saved each week: " + hours(result.savedWeekly),
      "- Hours saved each month: " + hours(result.savedMonthly),
      "- Published versions from the same core work: " + result.published,
      "- Output multiplier: " + result.multiplier.toFixed(1) + "x",
      "- Estimated weekly value of hours saved: " + money(result.valueWeekly),
      "",
      "Recommended simple workflow",
      steps.map(function (step, index) { return (index + 1) + ". " + step; }).join("\n")
    ].join("\n");
  }

  function render() {
    var input = currentInputs();
    var result = calculate(input);
    var steps = planFor(input, result);

    document.querySelector("#pieces-out").textContent = String(input.pieces);
    document.querySelector("#hours-out").textContent = String(input.hoursPerPiece);
    document.querySelector("#channels-out").textContent = String(input.channels);
    document.querySelector("#rate-out").textContent = "$" + input.rate;

    document.querySelector("#saved-weekly").textContent = hours(result.savedWeekly) + " hrs";
    document.querySelector("#saved-monthly").textContent = hours(result.savedMonthly) + " hrs";
    document.querySelector("#multiplier").textContent = result.multiplier.toFixed(1) + "x";
    document.querySelector("#value-monthly").textContent = money(result.valueMonthly);

    document.querySelector("#current-hours").textContent = hours(result.currentWeekly);
    document.querySelector("#workflow-hours").textContent = hours(result.workflowWeekly);
    document.querySelector("#published-count").textContent = String(result.published);

    var planList = document.querySelector("#plan-list");
    planList.innerHTML = "";
    steps.forEach(function (step) {
      var item = document.createElement("li");
      item.textContent = step;
      planList.appendChild(item);
    });

    copyBtn.dataset.summary = summaryText(input, result, steps);
  }

  [piecesEl, hoursEl, channelsEl, rateEl].forEach(function (el) {
    el.addEventListener("input", render);
  });

  copyBtn.addEventListener("click", function () {
    var text = copyBtn.dataset.summary || "";
    function done(ok) {
      copyStatus.textContent = ok
        ? "Summary copied. You can paste it into a note or message."
        : "Copy failed. Select the plan text and copy it yourself.";
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }).catch(function () { done(false); });
    } else {
      var area = document.createElement("textarea");
      area.value = text;
      document.body.appendChild(area);
      area.select();
      try {
        done(document.execCommand("copy"));
      } catch (error) {
        done(false);
      }
      document.body.removeChild(area);
    }
  });

  render();
})();
