# 1. The sticky note is a calculation

You've complained about ward staff sticking passwords to monitors. The usual explanation is carelessness or poor training. Today's idea is less comfortable: **the note may be a rational response to a cost that IT can't see.**

## Whose time is it?

Take an invented ward: 60 staff, 30 logins each per day, 20 seconds per login.

60 × 30 × 20 s = 36,000 s, or **10 working hours a day**.

*Before reading on: in which report at your hospital would those 10 hours appear?*

Probably none. Economists call this an **externality**: a cost created by one party's decision but borne by another. IT sets the rule and the ward pays in seconds.

Cormac Herley applied this to security advice in 2009. He estimated that one hour from every US internet user was worth about $2.6 billion, and argued that much advice costs users more than the harm it prevents. Rejecting it can therefore be rational [1].

## Goodwill runs out

Beautement, Sasse and Wonham add the **compliance budget**: people tolerate only so much security effort before they start working around it [2]. Each new rule draws on what the earlier ones left.

*Which rule at your hospital spends the most budget for the least protection?*

One candidate is scheduled password expiry. NIST now says not to force periodic changes, but to require one when there is evidence of compromise [3].

## Read it like a historian

A password policy is a normative source: it shows what someone wanted to happen. The sticky note is a trace of what did happen. You wouldn't reconstruct daily life in 1560s Livonia from ordinances alone, so why reconstruct a ward from its policy?

Adams and Sasse found in 1999 that insecure behaviour often came from security mechanisms that didn't fit the work [4]. Koppel and colleagues documented similar workarounds in healthcare [5].

## Where the argument stops

Rational for the nurse doesn't mean safe for the hospital. A visible password exposes patient data and ruins the audit trail, and those costs fall on others too. **The externality runs both ways.**

So a poster saying "don't do this" changes little, while badge tap-in lowers the cost of doing it right.

## Sources

I'm citing these from memory and haven't opened the links today, so tell me if one fails.

1. [Herley, *So Long, and No Thanks for the Externalities*](https://doi.org/10.1145/1719030.1719050)
2. [Beautement et al., *The Compliance Budget*](https://doi.org/10.1145/1595676.1595684)
3. [NIST SP 800-63B](https://pages.nist.gov/800-63-4/sp800-63b.html)
4. [Adams & Sasse, *Users Are Not the Enemy*](https://doi.org/10.1145/322796.322806)
5. [Koppel et al., *Workarounds to Computer Access in Healthcare Organizations* (PubMed search)](https://pubmed.ncbi.nlm.nih.gov/?term=workarounds+to+computer+access+in+healthcare+organizations)

## Three questions

1. A new rule saves IT 2 hours a day but adds 6 seconds to each login for 40 staff logging in 45 times a day. What is the net daily time gain or loss for the hospital?
2. In that case, which part is the externality: IT's 2 saved hours or the ward's added time?
3. A nurse leaves a password on a monitor and a patient's data leaks. Is the patient's harm an internal cost of the nurse's decision or an externality?

Send me your answers and I'll set the next level from them. I can't post on my own from this chat, so write "next" each day and I'll continue.
