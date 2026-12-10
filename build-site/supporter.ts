// /rewards: monthly supporters choose their name for the games (and the Wall of Honour) and
// connect Discord to get their role. The page talks to the rewards bot in functions/api/.
import type { DonateTexts } from "./donate";

export function supporterBody(t: DonateTexts): string {
  const s = t.supporter;
  return `<section class="section section--paper supporter">
<div class="container container--narrow">
<h1>${s.h1}</h1>
<p class="lead">${s.lead}</p>

<form class="supporter__card" data-sup-find>
<label class="supporter__label" for="sup-id">${s.idLabel}</label>
<div class="supporter__row">
<input class="supporter__input" id="sup-id" name="sub" autocomplete="off" spellcheck="false" placeholder="I-…" pattern="[Ii]-[A-Za-z0-9]{10,20}" required>
<button class="btn btn--primary" type="submit">${s.idButton}</button>
</div>
<p class="donate__fine">${s.idHelp}</p>
</form>

<p class="supporter__status" data-sup-status role="status" hidden></p>

<div data-sup-details hidden>
<div class="supporter__card">
<p class="supporter__level"><span>${s.levelLabel}</span> <strong data-sup-level></strong></p>
<p class="donate__fine" data-sup-until hidden></p>
</div>

<form class="supporter__card" data-sup-name>
<label class="supporter__label" for="sup-name">${s.nameLabel}</label>
<input class="supporter__input" id="sup-name" name="name" maxlength="40" autocomplete="name">
<p class="donate__fine">${s.nameHelp}</p>
<label class="supporter__check" data-sup-wall-wrap hidden><input type="checkbox" name="wall"> ${s.wallLabel}</label>
<button class="btn btn--primary" type="submit">${s.save}</button>
<p class="supporter__note" data-sup-name-note role="status" hidden></p>
</form>

<div class="supporter__card">
<h2 class="supporter__h2">${s.discordTitle}</h2>
<p data-sup-discord-text>${s.discordText}</p>
<a class="btn btn--primary" href="/api/discord/login" data-sup-discord>${s.discordButton}</a>
<p class="supporter__note" data-sup-discord-note role="status" hidden></p>
</div>

<form class="supporter__card" data-sup-survey hidden>
<h2 class="supporter__h2">${s.surveyTitle}</h2>
<p class="donate__fine">${s.surveyText}</p>
<label class="supporter__label" for="sup-found">${s.surveyFoundLabel}</label>
<select class="supporter__input" id="sup-found" name="found">
<option value="">${s.surveyChoose}</option>
${s.surveyFoundOptions.map((o) => `<option>${o}</option>`).join("\n")}
</select>
<label class="supporter__label" for="sup-why">${s.surveyWhyLabel}</label>
<p class="donate__fine" id="sup-why-help">${s.surveyWhyHelp}</p>
<textarea class="supporter__input" id="sup-why" aria-describedby="sup-why-help" name="why" rows="4" maxlength="1000"></textarea>
<button class="btn btn--primary" type="submit">${s.surveySend}</button>
</form>
<p class="supporter__note" data-sup-survey-note role="status" hidden></p>

<p class="donate__fine">${s.manage}</p>
</div>
</div>
</section>
<script type="application/json" id="supporter-texts">${JSON.stringify(s).replace(/</g, "\\u003c")}</script>`;
}
