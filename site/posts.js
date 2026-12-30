// Inselwinter – Reisedaten und Beiträge.
// Neuester Beitrag wird automatisch oben angezeigt.
// "fix: true" = feststehendes Datum, sonst "ca."
window.TRIP = {
  end: "2027-04-05", // Rückkehr (Platzhalter)
  stops: [
    { name: "Ulm",           date: "2026-12-27", fix: true, at: [9.99, 48.40] },
    { name: "Euronat",       date: "2026-12-28", fix: true, at: [-1.16, 45.40], via: [[4.8, 45.76]], note: "Silvester" },
    { name: "Cádiz",         date: "2027-01-02", fix: true, at: [-6.29, 36.53], via: [[-3.7, 40.4]], note: "Fähre nach Teneriffa" },
    { name: "Teneriffa",     date: "2027-01-04",            at: [-16.55, 28.30], ferry: true, via: [[-9.6, 33.6]] },
    { name: "Gran Canaria",  date: "2027-01-15",            at: [-15.60, 27.96], ferry: true },
    { name: "Lanzarote",     date: "2027-01-25",            at: [-13.66, 29.04], ferry: true },
    { name: "Fuerteventura", date: "2027-02-22",            at: [-14.02, 28.40], ferry: true }
  ]
};

window.POSTS = [
  {
    "id": "und-zack-unterwegs",
    "date": "2026-12-30",
    "place": "Euronat",
    "title": "Und zack, sind wir unterwegs! 🚐",
    "text": [
      "Wie schnell die Zeit doch verfliegt! Weihnachtstrubel, Feiertage, Familie und Freunde treffen, packen … und schon war es Zeit aufzubrechen.",
      "Am 27. Dezember sind wir für dieses Jahr ein letztes Mal im heimischen Bett aufgewacht. Draußen Regen, drinnen warm und gemütlich. Das nasse Wetter hat uns den Abschied ehrlich gesagt ein bisschen leichter gemacht.",
      "Dann ging's an die letzten Vorbereitungen: Wohnung auf Vordermann bringen, Altpapier wegbringen, die letzten Sachen in den Camper räumen, Wasser auffüllen, Vesper schmieren und uns von unserer Wohnung verabschieden.",
      "Knapp zehn Minuten saßen wir danach noch im Camper vor dem Haus und sind im Kopf alles durchgegangen: Haben wir wirklich alles erledigt? Alles eingepackt? Irgendwas vergessen? Ach, wird schon passen! Und dann ging's endlich los.",
      {
        "imgs": [
          {
            "src": "img/b2-selfie-abfahrt-2.jpg",
            "alt": "Lena und Moritz im Camper vor dem Haus, kurz vor der Abfahrt"
          },
          {
            "src": "img/b2-tankstelle.jpg",
            "alt": "Nächtlicher Tankstopp, durchs Seitenfenster des Campers fotografiert"
          }
        ],
        "layout": "natural"
      },
      {
        "h": "Croissant statt Autobahnraststätte"
      },
      "Der Verkehr war eher so lala, aber immerhin haben wir es am ersten Tag bis nach Gouzon geschafft, auf einen kostenlosen Stellplatz mit Service und Klo. Damit lag schon mehr als die Hälfte der Strecke bis zu unserem ersten Ziel hinter uns.",
      "Am nächsten Morgen gab es direkt das erste französische Croissant und „deux petits cafés“. So muss ein Morgen in Frankreich beginnen, egal ob am Meer oder an der Autobahn. 😊 Danach ging es weiter über Bordeaux, bis wir schließlich in Euronat an der Atlantikküste angekommen sind.",
      {
        "imgs": [
          {
            "src": "img/b2-van-haus.jpg",
            "alt": "Der Camper vor dem Holzhaus in Euronat im Morgenlicht"
          },
          {
            "src": "img/b2-haus-morgen.jpg",
            "alt": "Das Holzhaus in Euronat zwischen Pinien im Sonnenaufgang"
          }
        ]
      },
      {
        "h": "Geburtstag in Euronat"
      },
      "Dort haben uns Moritz' Eltern und die beiden Hunde mit Geburtstagskuchen und Girlande empfangen. Abends haben wir mit ein paar Gläsern Wein auf Lenas Geburtstag angestoßen und richtig fein gegessen. Leben wie Gott in Frankreich eben!",
      {
        "imgs": [
          {
            "src": "img/b2-fruehstueck.jpg",
            "alt": "Geburtstagsfrühstück mit Blick in den Garten"
          },
          {
            "src": "img/b2-girlande.jpg",
            "alt": "Happy-Birthday-Girlande vor dem Fenster"
          },
          {
            "src": "img/b2-hunde.jpg",
            "alt": "Die beiden Hunde auf dem Bett"
          },
          {
            "src": "img/b2-pinien.jpg",
            "alt": "Pinien im Morgennebel mit Sonnenstrahlen"
          }
        ]
      },
      {
        "h": "Tage am Atlantik"
      },
      "Jetzt genießen wir die Tage hier: Wir kaufen in der Markthalle in Soulac frische Sachen ein, kochen zusammen und genießen die Meeresluft.",
      {
        "imgs": [
          {
            "src": "img/b2-kaese-lena.jpg",
            "alt": "Lena vor einem Käsestand in der Markthalle"
          },
          {
            "src": "img/b2-montreal.jpg",
            "alt": "Die Bäckerei Montréal sur Mer in Soulac"
          },
          {
            "src": "img/b2-baeckerei.jpg",
            "alt": "Ein älterer Herr in der Bäckerei, durchs Schaufenster fotografiert"
          }
        ],
        "layout": "lead"
      },
      {
        "imgs": [
          {
            "src": "img/b2-markt.jpg",
            "alt": "Moritz' Eltern und Lena beim Einkaufen in Soulac"
          },
          {
            "src": "img/b2-soulac.jpg",
            "alt": "Spaziergang durch die Fußgängerzone von Soulac"
          }
        ]
      },
      {
        "imgs": [
          {
            "src": "img/b2-fisch.jpg",
            "alt": "Langustinen und Jakobsmuscheln auf Eis"
          },
          {
            "src": "img/b2-kaese.jpg",
            "alt": "Blick in die Käsetheke"
          }
        ],
        "layout": "lead"
      },
      {
        "imgs": [
          {
            "src": "img/b2-strand-selfie.jpg",
            "alt": "Selfie am Strand mit Moritz' Eltern"
          }
        ]
      },
      "Morgen ist Silvester, und darauf freuen wir uns schon sehr. Nur das Wetter will noch mitfeiern: Heute Nacht soll hier ein ordentlicher Sturm aufziehen, der bis morgen Abend bleibt. Wir sind gespannt und hoffen, dass wir nicht wegfliegen! 🌬️",
      {
        "imgs": [
          {
            "src": "img/b2-van-strand.jpg",
            "alt": "Der Camper am Strand im Nebel, Lena in der Tür"
          },
          {
            "src": "img/b2-sandstrasse.jpg",
            "alt": "Vom Wind verwehter Sand auf der Straße durch die Dünen"
          }
        ]
      },
      {
        "h": "Und dann: ab zur Fähre"
      },
      "Am 1. Januar starten wir in aller Früh, denn bis Cádiz liegen rund 1.300 Kilometer vor uns. Am 2. Januar geht es dort auf die Fähre nach Teneriffa.",
      "Die Wettervorhersage für die Überfahrt ist aktuell noch nicht so prickelnd, aber wir werden sehen. Die Reiseapotheke ist jedenfalls prall gefüllt, damit wir uns notfalls ordentlich wegballern können. Wie an Silvester, nur eben zwei Tage später. 😄",
      "Schön, wieder unterwegs zu sein! ❤️ Moritz & Lena"
    ]
  },
  {
    id: "bald-gehts-los",
    date: "2026-11-16",
    place: "Ulm",
    title: "Bald geht's los",
    text: [
      "Hallo ihr Lieben! Wie die meisten von euch wissen, tauschen wir diesen Winter den Ulmer Nebel gegen Sonne, Wind und Atlantik: Drei Monate sind wir mit dem Van auf den Kanaren unterwegs. Und weil wir euch gern ein bisschen mitnehmen wollen, gibt es diese kleine Seite.",
      "Auf Instagram bekommt ihr ja schon einiges mit. Hier wird es etwas ausführlicher und persönlicher: wo wir gerade stehen, was wir erleben, wie sich das Leben im Van anfühlt und wie das eigentlich so funktioniert, drei Monate auf den Kanaren mit Arbeiten, Surfen und allem, was dazugehört.",

      { h: "So funktioniert die Seite" },
      "Ganz oben seht ihr die Karte. Der rote Punkt zeigt, wo wir gerade sind, die schwarzen Zahlen sind unsere Berichte. Klickt auf eine Zahl, und ihr landet direkt beim passenden Bericht. Der neueste steht immer ganz oben. Sobald ein neuer dazukommt, sagen wir im WhatsApp-Kanal Bescheid, ihr müsst also nichts verpassen.",

      { h: "Der Plan" },
      "Wenn alles klappt, rollen wir am 27. Dezember in Ulm los. Erster Stopp ist Euronat an der französischen Atlantikküste: Pinienwald, Dünen, Meer. Dort feiern wir Silvester mit Moritz' Eltern, bevor es richtig losgeht.",
      { imgs: [ { src: "img/euronat.jpg", alt: "Holzhaus zwischen hohen Pinien in Euronat" } ] },
      "Danach geht es quer durch Spanien runter nach Cádiz. Am 2. Januar rollen wir dort auf die Fähre, und dann heißt es erstmal: rund 38 Stunden auf dem Wasser. Ankunft auf Teneriffa, und die Kanaren können kommen. Auf Teneriffa bleiben wir bis etwa Mitte Januar, danach geht es für rund zehn Tage nach Gran Canaria. Um den 24. Januar fahren wir dann recht zügig rüber nach Lanzarote, wo wir uns mit Linus und Hannes treffen. Dort bleiben wir auf jeden Fall erstmal zwei Wochen, und danach teilt sich die restliche Zeit zwischen Lanzarote und Fuerteventura auf, mal schauen, wohin uns Wind und Wellen ziehen.",

      { h: "Unser Zuhause auf Rädern" },
      "Unterwegs sind wir mit einem Sunlight T66. Mit dem waren wir letztes Jahr schon über Silvester auf Sardinien, und spätestens da war klar: Für so eine Reise ist er eigentlich perfekt.",
      { imgs: [
        { src: "img/van-meer.jpg", alt: "Der Van vor dem Meer, zwischen Büschen" },
        { src: "img/van-klippe.jpg", alt: "Der Van an einer Klippe über dem Meer, von oben" },
        { src: "img/van-kueste.jpg", alt: "Der Van auf einer grünen Steilküste im Abendlicht" }
      ], layout: "lead" },
      "Mit knapp unter sieben Metern ist er groß genug, dass man sich auch über drei Monate nicht auf die Füße tritt, und trotzdem noch recht handlich. Wir hoffen, dass uns damit gerade auf Teneriffa und Gran Canaria die engen Bergstraßen nicht zu klein werden und wir dort alles erkunden können, was wir uns vorgenommen haben. Unser Lieblingsplatz ist vorne die große Sitzgruppe. Die Fahrersitze lassen sich umdrehen, und so haben zwei Leute ganz entspannt Platz zum Arbeiten, Essen oder einfach Rausschauen.",
      "Hinten wird geschlafen, dazwischen gibt es eine kleine Küche und ein Bad mit Dusche. Mehr braucht es eigentlich nicht.",
      { imgs: [
        { src: "img/van-sitzgruppe.jpg", alt: "Sitzgruppe mit Tisch und umgedrehtem Fahrersitz unter dem Dachfenster" },
        { src: "img/van-kueche.jpg", alt: "Die Küche im Van mit warmem Licht" },
        { src: "img/van-tuer.jpg", alt: "Blick durch die offene Tür in den Van, mit Bildern und Pflanzen" },
        { src: "img/van-bad.jpg", alt: "Moritz macht ein Spiegel-Selfie im Bad des Vans" },
        { src: "img/van-bett.jpg", alt: "Die Betten im hinteren Teil des Vans" }
      ] },

      { h: "Arbeiten unterwegs" },
      "Für uns sind die drei Monate, wie so oft, eine Mischung aus Arbeiten und Reisen: Wir arbeiten beide ganz normal weiter, Lena zu 80 Prozent und Moritz mit seinen Foto- und Videoprojekten. Wir sind selbst gespannt, wie sich das einpendelt, mit Videocalls am Vormittag und Surfen am Nachmittag, so zumindest der Plan.",
      "Die große Frage ist natürlich das Internet. Auf Fuerteventura und Lanzarote war es bei uns bisher meistens gut. Damit wir aber auch an abgelegenen Plätzen arbeiten können, haben wir ein Reise-Starlink dabei. Wie gut das funktioniert, erzählen wir euch dann von unterwegs.",

      { h: "Besucht uns!" },
      "Und wer uns besuchen will: Wann wir ungefähr wo sind, wisst ihr jetzt ja, und auf der Karte oben könnt ihr es jederzeit nachschauen. Ab Februar auf Lanzarote oder Fuerteventura passt es super. Die beiden Inseln liegen nur rund 30 Minuten Fähre auseinander, da sind wir flexibel und kommen euch einfach entgegen. Sagt uns rechtzeitig Bescheid, wir freuen uns riesig auf euch!",

      { h: "Fragt uns was" },
      "Ihr wollt etwas wissen: zum Van, zur Fähre, zum Arbeiten unterwegs, zu den Inseln oder zu was auch immer? Schreibt uns einfach per WhatsApp. Eure Fragen sammeln wir und beantworten sie in den nächsten Berichten.",
      "Wir freuen uns riesig, dass ihr mitlest. Bis bald, Lena & Moritz"
    ]
  }
];
