/* The argument map: every part leaves its result here, and earlier results stay in place. */
(function(){
const DATA={
 1:{q:'What is on offer?',c:'The offer is not new: human nature has always been changing.',
  claims:[['Transhumanism is an old project with a new target.','Reason was once meant to improve society. Now it is aimed at body and mind.','Hughes; Wolbring'],
   ['The line between curing and upgrading depends on “normal.”','One and the same pill can be either.','Wolbring'],
   ['Human nature has never stood still.','So “it will change us” is not yet a reason to refuse.','Bostrom; Nietzsche']],
  next:'But a change can go very far. What if you are no longer human afterward? Sam is about to find out.'},
 2:{q:'Still human, still you?',c:'Leaving our species is not a loss in itself.',
  claims:[['Species is a label with blurred edges.','Sam, like Bea, can lose the label without losing anything else.','Persson & Savulescu; Nietzsche'],
   ['What makes you <i>you</i> is disputed.','It may be a chain of memories, or there may be no fixed self at all.','Locke and More against Hume and Hughes'],
   ['So leaving our species is not a loss in itself.','That alone is no reason to refuse the offer.','Persson & Savulescu, 2010, p. 660']],
  next:'But does Sam still <b>matter</b> as much as you do? The next letter has an answer.'},
 3:{q:'Would you still matter?',c:'Equal dignity needs protection, not a test.',
  claims:[['Moral status cannot rest on species.','Sam would lose equal standing for no reason that matters.','Persson & Savulescu'],
   ['Ability is a dangerous replacement.','Every test leaves someone out, and such tests have a dark history.','Wolbring'],
   ['Equal dignity is something we protect together.','Laws have widened the moral circle before. They could include posthumans.','Bostrom; Hughes']],
  next:'Equal rights on paper are one thing. What happens on your street when most neighbors accept the offer and you do not?'},
 4:{q:'What if everyone says yes?',c:'Each private yes moves what counts as normal for all.',
  claims:[['“Normal” can move while your body stays the same.','Then healthy people are treated as patients.','Wolbring'],
   ['Access decides who falls behind.','The gap may be a jump or a slope. In both cases, wealth matters.','Wolbring; Bostrom; Persson & Savulescu'],
   ['A private yes has public effects.','Law can protect the unenhanced. Respect also needs a change in what we admire.','Bostrom; Wolbring']],
  next:'So far, the upgrades made people stronger and smarter. Did they make them better? The next letter puts the street to the test.'},
 5:{q:'Which ability do we need most?',c:'More power does not make us better.',
  claims:[['More power does not make us better.','Technology extends our reach, while our concern stays close to home.','Persson & Savulescu; Hughes'],
   ['The ability we lack most may be a moral one.','We need to cooperate with strangers and with people not yet born.','Persson & Savulescu'],
   ['But “better” has no single meaning.','Greater abilities, better morals, or overcoming oneself?','Bostrom; Persson & Savulescu; Nietzsche; Wolbring']],
  next:'Somebody will have to choose which “better” we pursue. On the next letter, the line for the signature is empty.'},
 6:{q:'Who gets to sign?',c:'Every signature has a price.',
  claims:[['Improving other people by force has a terrible history.','This is why transhumanists insist on individual choice.','Sorgner; Bostrom'],
   ['Individual choice has limits too.','A child cannot sign, and private choices move everyone’s “normal.”','Habermas; Wolbring'],
   ['So every signature has a price.','Transhumanists themselves are torn between freedom and rule by experts.','Hughes']],
  next:'We have asked what, who, and how. One question is still missing, and it comes from far away.'},
 7:{q:'Why would we want this?',c:'The offer asks what gives your life meaning.',
  claims:[['Nature alone does not tell us what is good.','Yet Kass has a point: not every improvement improves a life.','Kass; Bostrom'],
   ['Every chain of reasons ends in a choice.','This holds for those who accept and for those who refuse.','Hughes'],
   ['So the offer is a question about meaning.','For Sorgner, the posthuman matters because it can give life a purpose.','Sorgner; Nietzsche']],
  next:'All seven letters are open. The clinic is still waiting for your reply.'}
};
window.DATA=DATA;
const PARTS=['The offer','What exactly is on offer?','Would you still be human, and still you?','Would you still matter?','What if everyone else says yes?','Which ability do we need most?','Who gets to sign?','Why would we want this at all?','Your reply'];
window.PARTS=PARTS;
window.ArgumentMap=function(n){
  const d=DATA[n],old=Object.keys(DATA).filter(k=>k<n);
  return `<h1 class="mid">The argument so far</h1>${old.length?`<div class="past">${old.map(k=>`<p><b>${k}</b>${DATA[k].c}</p>`).join('')}</div>`:''}
  <div class="route"><div class="start"><span>Part ${n}</span><b>${d.q}</b></div>${d.claims.map(c=>`<div class="claim"><b>${c[0]}</b><p>${c[1]}</p><small>${c[2]}</small></div>`).join('')}</div>
  <p class="bridge ground">${d.next}</p>`;
};
})();
