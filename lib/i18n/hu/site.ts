// A magyar szótár a típusforrás: az angolnak ezt a szerkezetet kell kielégítenie.
export const huSite = {
  meta: {
    // A címek 60, a leírások 155 karakter alatt maradnak, mert a Google
    // nagyjából ott vágja el őket a találati listában.
    default_title: "DEV DUO | AI-automatizálás és egyedi szoftver kkv-knak",
    title_template: "%s | DEV DUO",
    description:
      "AI-automatizálás, egyedi szoftver és weboldal kis- és középvállalkozásoknak. Egy jól körülhatárolt folyamattal kezdünk, és a fejlesztőkkel egyeztetsz.",
    short_description:
      "AI-automatizálás és egyedi szoftver kis- és középvállalkozásoknak: kevesebb kézi adminisztráció, több idő a valódi munkára.",
    keywords: [
      "AI-automatizálás",
      "AI automatizálás kkv",
      "folyamatautomatizálás",
      "adminisztráció automatizálása",
      "ajánlatkérések feldolgozása",
      "egyedi szoftverfejlesztés",
      "rendszerintegráció",
      "egyedi webalkalmazás",
      "weboldal készítés",
    ],
    twitter_title: "DEV DUO | AI-automatizálás és egyedi szoftver kkv-knak",
    // A cím és a leírás a kötőjeles, a H1 és a törzsszöveg a kötőjel nélküli
    // alakot használja, így az oldal mindkét írásmódra illeszkedik.
    agencies_title: "White-label webfejlesztés ügynökségeknek",
    agencies_description:
      "White-label fejlesztői kapacitás ügynökségeknek. A végügyféllel nem tartunk kapcsolatot, a forráskód bármikor átadható. Next.js, React, Node.js.",
    service_type: "White-label webfejlesztés",
    service_audience: "Marketing- és webügynökségek",
    privacy_description:
      "A devduo.eu adatkezelési tájékoztatója: az adatkezelő adatai, a kezelt adatok köre, a jogalapok, a megőrzési idők és az érintetti jogok.",
    terms_description:
      "A DEV DUO általános szerződési feltételei: a szolgáltatások köre, a szerződéskötés menete, a díjazás, a szerzői jogok és a panaszkezelés.",
    imprint_description:
      "A devduo.eu üzemeltetőjének adatai: név, székhely, adószám, nyilvántartási szám és elérhetőség.",
  },
  shell: {
    nav: {
      services: "Szolgáltatások",
      about: "Rólunk",
      portfolio: "Referenciák",
      contact: "Kapcsolat",
      cta: "Beszéljük át",
      home: "Főoldal",
      privacy_policy: "Adatvédelmi tájékoztató",
      terms_of_service: "Általános Szerződési Feltételek",
      imprint: "Impresszum",
      agencies: "Ügynökségeknek",
      language_switch: "Váltás angol nyelvre",
      menu_open: "Menü megnyitása",
      menu_close: "Menü bezárása",
    },
    footer: {
      description:
        "AI-automatizálás, egyedi szoftver és weboldalak kis- és középvállalkozásoknak.",
      nav_title: "Navigáció",
      connect_title: "Kapcsolat",
      built_with: "Készült",
      by: "által - DevDuo",
      copyright: "DevDuo Studio. Minden jog fenntartva.",
    },
  },
  home: {
    hero: {
      badge: "Üzleti megoldások kkv-knak",
      title_part1: "Kevesebb kézi adminisztráció, ",
      title_gradient: "több idő ",
      title_part2: "a valódi munkára.",
      description:
        "AI-automatizálást és egyedi szoftvert építünk kis- és középvállalkozásoknak. Megnézzük, hol megy el a legtöbb idő, és egy jól körülhatárolt folyamattal kezdünk.",
      cta_primary: "Nézzük meg a folyamatodat",
      cta_secondary: "Munkáink",
      avatar_alt_first: "Maró Hajnalka, szoftverfejlesztő",
      avatar_alt_second: "Tar József, szoftvermérnök",
      first_name: "Maró Hajnalka",
      first_role: "Szoftverfejlesztő",
      second_name: "Tar József",
      second_role: "Szoftvermérnök",
    },
    calculator: {
      badge: "Számold ki",
      title_part1: "Mennyi időt ",
      title_accent: "nyerhetsz vissza?",
      form_title: "Mennyibe kerül nálatok a manuális munka?",
      requests: "Ajánlatkérés hetente",
      minutes: "Manuális munka egy kéréssel",
      hourly_cost: "Egy munkaóra költsége",
      share: "Ebből átvehető",
      unit_requests: "db",
      unit_minutes: "perc",
      unit_hours: "óra",
      week_title: "Egy munkatársad hete, óránként",
      days: ["H", "K", "Sze", "Cs", "P"],
      freed: "Felszabaduló idő",
      remaining: "Megmaradó manuális munka",
      other: "Minden más munka",
      result_title: "Amit egy év alatt visszakaphatsz",
      result_hours: "munkaidő, amit másra fordíthattok",
      result_value: "ennyi munkaidő értéke évente",
      note: "Példaszámokkal indul, állítsd be a sajátjaidat. 48 munkahéttel számol, a megoldás ára nincs benne. Becslés, nem ígéret.",
    },
    audience: {
      badge: "Kinek szól",
      title_part1: "Kkv-knak ",
      title_accent: "építünk",
      items: [
        {
          title: "Nagykereskedés és gyártás",
          desc: "E-mailben érkező rendelések és ajánlatkérések",
          result: "Gyorsabban megy ki az ajánlat",
        },
        {
          title: "Tervezőiroda",
          desc: "Tervek, műszaki adatok és ajánlatok összeállítása",
          result: "Több idő marad a tervezésre",
        },
        {
          title: "Társasházkezelés",
          desc: "Lakói bejelentések, levelek és számlák",
          result: "Kevesebb elveszett bejelentés",
        },
        {
          title: "Magánrendelő",
          desc: "Időpontok, visszahívások és kérdések",
          result: "Kevesebb telefon a recepción",
        },
      ],
    },
    about: {
      badge: "Rólunk",
      title_part1: "Mit kapsz, ",
      title_accent: "ha velünk dolgozol?",
      description1:
        "Nem űrlapot töltesz ki, majd hetek múlva átveszel valamit. Végig tudod, hol tart a projekt, mi történik és miért. Ketten dolgozunk a feladaton, így mindig van konkrét ember, akit megkérdezhetsz.",
      description2:
        "Az átadás nem zárja le a munkát. Ha kérdésed van, ha módosítani kell, vagy ha a rendszer tovább nő, elérhetők vagyunk. Nem ügyfélszolgálat válaszol, hanem az, aki a kódot írta.",
      reasons_title: "Miért minket válassz?",
      reasons: [
        {
          title: "Kiszámítható határidő",
          desc: "A becslést írásban adjuk meg, a szállítást kétheti ciklusokra bontjuk. Ha csúszás várható, azt előre jelezzük, nem a határidő napján.",
        },
        {
          title: "Közvetlen kapcsolat a fejlesztőkkel",
          desc: "Nincs projektmenedzsment-réteg a kérdés és a válasz között. Azzal egyeztetsz, aki a feladatot elvégzi.",
        },
        {
          title: "Átadható kód és infrastruktúra",
          desc: "A forráskódot és a fiókokat bármikor átadjuk. Nem kötünk ki kizárólagosságot, és hozzáférést nem tartunk vissza.",
        },
        {
          title: "Folyamatos elérhetőség",
          desc: "Az átadás után is válaszolunk. A hibajavítás feltételeit az Általános Szerződési Feltételek rögzítik, nem szóbeli ígéret.",
        },
      ],
    },
    services: {
      badge: "Miben segítünk?",
      title_part1: "Mit nyer vele ",
      title_accent: "a céged?",
      // Az előnyök sorrendje kötött: a Services komponens ehhez rendeli a szolgáltatásokat.
      groups: [
        { title: "Időt spórol", desc: "Kevesebb gépelés, másolás és keresgélés." },
        { title: "Bevételt hoz", desc: "Könnyebb nálad érdeklődni, rendelni, ügyet intézni." },
        { title: "Kiesést előz meg", desc: "A rendszer, amire a munkátok épül, működik." },
      ],
      items: [
        {
          title: "AI-automatizálás",
          desc: "Beérkező e-mailek, ajánlatkérések és dokumentumok feldolgozása kézi gépelés helyett. Az AI előkészíti az adatlapot vagy a választ, a döntés a munkatársadnál marad.",
        },
        {
          title: "Rendszerek összekötése",
          desc: "Számlázó, webshop, ügyfélnyilvántartás és vállalatirányítási rendszer összekapcsolása, hogy ugyanazt az adatot ne kelljen többször felvinni.",
        },
        {
          title: "Egyedi szoftver és ügyfélportál",
          desc: "Bejelentkezéssel védett felületek saját adminisztrációval, ha a kész programok nem követik a cég működését.",
        },
        {
          title: "Weboldalak",
          desc: "Gyors, mobilon is jól használható bemutatkozó oldalak cégeknek és szervezeteknek, több nyelven is.",
        },
        {
          title: "Meglévő rendszer továbbfejlesztése",
          desc: "Futó projektet is átveszünk: hibajavítás, új funkciók, gyorsítás és frissítés.",
        },
        {
          title: "Üzemeltetés",
          desc: "Frissítés, felügyelet és hibaelhárítás az átadás után is. A feltételeket külön karbantartási szerződés rögzíti.",
        },
      ],
    },
    example: {
      badge: "A gyakorlatban",
      title_part1: "Egy ajánlatkérés ",
      title_accent: "útja",
      manual_title: "Most, kézzel",
      manual_steps: [
        "E-mail elolvasása",
        "Rajz megnyitása",
        "Adatok átgépelése",
        "Hiányzó adat keresése",
        "Válasz megírása",
      ],
      automated_title: "Automatizálva: a munkatársad ellenőriz és dönt",
      email_title: "Beérkező e-mail",
      email_subject: "Tárgy: Ajánlatkérés, tartókonzol",
      email_body:
        "Szia! 40 darab tartókonzolra kérnénk ajánlatot a mellékelt rajz szerint, január végi szállítással.",
      email_file: "konzol-rajz.pdf",
      sheet_title: "Adatlap, az AI előkészítette",
      sheet_rows: [
        { label: "Ügyfél", value: "Minta Kft." },
        { label: "Termék", value: "Tartókonzol" },
        { label: "Mennyiség", value: "40 db" },
        { label: "Határidő", value: "január 31." },
      ],
      sheet_missing: { label: "Anyag", value: "hiányzik" },
      reply_title: "Válasz, jóváhagyásra vár",
      reply_body:
        "Köszönjük a megkeresést! Az ajánlathoz még egy adatra van szükségünk: milyen anyagból készüljön a konzol?",
      reply_approve: "Jóváhagyom",
      reply_edit: "Átírom",
      note: "Szemléltető példa, kitalált adatokkal.",
    },
    process: {
      badge: "Hogyan dolgozunk",
      title_part1: "Így fogunk ",
      title_accent: "dolgozni veled",
      steps: [
        {
          number: "1",
          title: "Konzultáció",
          desc: "Először a feladatot értjük meg, csak utána javaslunk megoldást. Egy rövid beszélgetésből kiderül, mire van szükség, és közösen kijelöljük az irányt.",
        },
        {
          number: "2",
          title: "Fejlesztés",
          desc: "Tervezünk és építünk, közben végig látható, hol tart a munka. Ha valami változik, arról időben szólunk, nem az átadáskor.",
        },
        {
          number: "3",
          title: "Tesztelés",
          desc: "Az átadás előtt mi nézzük át. Telefonon, tableten és asztali böngészőben is ellenőrizzük a működést.",
        },
        {
          number: "4",
          title: "Élesítés",
          desc: "Elindítjuk a rendszert, és megmutatjuk, hogyan kezelhető. Az átadás után is elérhetők maradunk.",
        },
      ],
    },
    background: {
      badge: "Szakmai háttér",
      title_part1: "Hol szereztük ",
      title_accent: "a tapasztalatot",
      description:
        "Ketten vagyunk, összesen több mint 20 év fejlesztői tapasztalattal. Ez a tapasztalat korábbi munkaviszonyainkban gyűlt össze, olyan projekteken, amelyeken fejlesztőként dolgoztunk.",
      items: [
        "OTP",
        "K&H",
        "Porsche",
        "Osztrák és dán megbízók",
        "Állami projektek",
      ],
    },
    portfolio: {
      badge: "Referenciák",
      title_part1: "Eddigi ",
      title_accent: "munkáink",
      projects: [
        {
          title: "Dikorn",
          category: "Weboldal",
          description:
            "Egy dunakeszi korfballműhely kétnyelvű weboldala: csapat, mérések, kutatás és innováció egy helyen.",
        },
        {
          title: "VibeVaults",
          category: "Saját SaaS termék",
          description:
            "Visszajelzés-gyűjtő widget ügynökségeknek. Authentikáció, jogosultságkezelés, valós idejű funkciók és előfizetés-kezelés.",
        },
        {
          title: "Tar Engineering",
          category: "Ipari weboldal",
          description:
            "Gépgyártó vállalat kétnyelvű bemutatkozó oldala Nuxt.js alapon.",
        },
      ],
    },
    contact: {
      badge: "Kapcsolatfelvétel",
      title_part1: "Beszéljük át ",
      title_accent: "a feladatot",
      description:
        "Írd le röviden, melyik feladat viszi el a legtöbb időt, vagy mit szeretnél megépíteni. Telefonon is elérsz minket.",
      email_label: "Írj nekünk",
      avatar_alt_first: "Maró Hajnalka LinkedIn profilja",
      avatar_alt_second: "Tar József LinkedIn profilja",
      write_to_first: "Keress engem",
      write_to_second: "Vagy engem",
      linkedin_label: "LinkedIn",
      success: {
        title: "Elküldve",
        body: "Köszönjük az üzenetet. Hamarosan jelentkezünk.",
        again: "Új üzenet küldése",
      },
      errors: {
        missing_fields: "Minden mező kitöltése kötelező.",
        send_failed:
          "Az üzenetet nem sikerült elküldeni. Kérjük, próbáld újra, vagy írj közvetlenül: hajnalka@devduo.eu",
        server_error: "Szerverhiba. Kérjük, próbáld újra később.",
        network: "Hálózati hiba. Kérjük, próbáld újra.",
      },
      form: {
        name: "Név",
        email: "Email",
        subject: "Tárgy",
        message: "Üzenet",
        choose: "Válassz",
        submit: "Üzenet küldése",
        sending: "Küldés...",
        options: [
          "AI-automatizálás",
          "Egyedi szoftver vagy portál",
          "Rendszerek összekötése",
          "Weboldal",
          "Meglévő projekt vagy üzemeltetés",
          "Ügynökségi együttműködés",
          "Egyéb",
        ],
        privacy_notice_before:
          "Az űrlap elküldésével tudomásul veszed, hogy a megadott adatokat a megkeresés megválaszolása céljából kezeljük. Részletek: ",
        privacy_notice_link: "Adatvédelmi tájékoztató",
        privacy_notice_after: ".",
      },
    },
  },
  agencies: {
    hero: {
      badge: "Ügynökségeknek",
      title_part1: "Fejlesztői kapacitás ",
      title_accent: "white label alapon",
      description:
        "A DEV DUO marketing- és webügynökségek fejlesztői alvállalkozója. A fejlesztést mi végezzük, az ügyfélkapcsolat és a márka az ügynökségé marad.",
      cta_primary: "Beszéljünk egy feladatról",
      cta_secondary: "Gyakori kérdések",
    },
    split: {
      badge: "Szerepmegosztás",
      title_part1: "Mit csinál az ügynökség, ",
      title_accent: "és mit csinálunk mi",
      yours_title: "Az ügynökség dolga",
      yours: [
        "Ügyfélkapcsolat és kommunikáció",
        "Márka és arculat",
        "Design és felhasználói élmény",
        "Árazás és ajánlatadás",
        "A projekt szervezése az ügyfél felé",
      ],
      ours_title: "A mi dolgunk",
      ours: [
        "Fejlesztés és kódminőség",
        "Technikai döntések és architektúra",
        "Szállítás a megbeszélt ütemben",
        "Tesztelés élesítés előtt",
        "Üzemeltetés és hibajavítás",
      ],
    },
    scope: {
      badge: "Hatókör",
      title_part1: "Mit vállalunk ",
      title_accent: "és mit nem",
      yes_title: "Vállaljuk",
      yes: [
        "Next.js, React és TypeScript alapú fejlesztést",
        "Node.js backendet, PostgreSQL és Supabase adatréteget",
        "Rendszerintegrációt és egyedi API-bekötést",
        "Munkát meglévő kódbázison",
        "Fejlesztői kapacitáspótlást futó projektben",
      ],
      no_title: "Nem vállaljuk",
      no: [
        "WordPress rendszeren belüli fejlesztést",
        "WooCommerce rendszeren belüli fejlesztést",
      ],
      note: "Meglévő WordPress oldal mellé épített különálló alkalmazást vagy API-réteget viszont vállalunk. Ilyenkor a WordPress a helyén marad, az új funkció pedig önálló rendszerként fut mellette.",
    },
    whitelabel: {
      badge: "White label",
      title_part1: "Hogyan működik ",
      title_accent: "a white label együttműködés",
      items: [
        {
          title: "A végügyféllel nem tartunk kapcsolatot",
          desc: "Minden kommunikáció az ügynökségen keresztül megy. Nem írunk és nem telefonálunk a közös ügyfélnek.",
        },
        {
          title: "Nem jelenünk meg referenciaként",
          desc: "A közös munka nem kerül fel a weboldalunkra és a portfóliónkba. A kész oldal láblécében nincs built by megjelölés.",
        },
        {
          title: "Nem keressük meg a közös ügyfelet",
          desc: "Az együttműködés alatt és utána sem fordulunk önállóan ajánlattal az ügynökség ügyfeléhez.",
        },
        {
          title: "NDA alapból",
          desc: "Titoktartási megállapodást a munka megkezdése előtt aláírunk. Nem kell külön kérni.",
        },
      ],
    },
    process: {
      badge: "Indulás",
      title_part1: "Hogyan indul ",
      title_accent: "egy fejlesztési projekt",
      steps: [
        {
          number: "1",
          title: "Brief átvétele",
          desc: "Megkapjuk a feladatot és a designt. Ha valami hiányzik a becsléshez, azt egyben kérdezzük vissza, nem apránként.",
        },
        {
          number: "2",
          title: "Becslés írásban",
          desc: "Napokban megadott becslést és szállítási határidőt küldünk írásban. Ez az ajánlat része, nem szóbeli tájékoztatás.",
        },
        {
          number: "3",
          title: "Kétheti szállítási ciklusok",
          desc: "Kéthetente működő állapotot adunk át, amit tesztelni lehet. Az eredményt nem a projekt végén látod először.",
        },
        {
          number: "4",
          title: "Átadás",
          desc: "Átadjuk a forráskódot, a fiókokat és a dokumentációt. Az élesítést az ügynökség ütemezi.",
        },
      ],
      highlight:
        "Ha a becsléshez képest több mint 20 százalékos csúszás várható, azt akkor jelezzük, amikor kiderül. Nem a számlázáskor.",
      lead_time: "A szokásos indulási átfutási idő a megrendeléstől számított egy hét.",
    },
    ownership: {
      badge: "Tulajdon",
      title_part1: "A kód és a fiókok ",
      title_accent: "az ügynökségé",
      items: [
        "A forráskódot bármikor átadjuk, a munka közben is.",
        "A fiókokat és a hozzáféréseket hiánytalanul átadjuk.",
        "Nem kötünk ki kizárólagosságot. Az ügynökség bármikor másik fejlesztőre válthat.",
        "A továbbfejlesztéshez nem szükséges a részvételünk.",
      ],
    },
    team: {
      badge: "Kik vagyunk",
      title_part1: "Kikkel fogsz ",
      title_accent: "dolgozni",
      members: [
        {
          name: "Maró Hajnalka",
          role: "Szoftverfejlesztő",
          alt: "Maró Hajnalka, szoftverfejlesztő",
        },
        {
          name: "Tar József",
          role: "Szoftvermérnök",
          alt: "Tar József, szoftvermérnök",
        },
      ],
      linkedin_label: "LinkedIn profil megnyitása",
    },
    faq: {
      badge: "Gyakori kérdések",
      title_part1: "Gyakori kérdések ",
      title_accent: "a white label együttműködésről",
      items: [
        {
          q: "Megjelennek az ügyfelem előtt?",
          a: "Nem. A végügyféllel nem tartunk kapcsolatot, és a közös munka nem kerül fel referenciaként a weboldalunkra. A kész oldal láblécében sincs built by megjelölés.",
        },
        {
          q: "Mi történik, ha csúszik a becslés?",
          a: "Ha a becsléshez képest több mint 20 százalékos csúszás várható, azt akkor jelezzük, amikor kiderül. Így az ügynökség időben tud egyeztetni az ügyféllel. A csúszás nem a számlán jelenik meg először.",
        },
        {
          q: "Ki kommunikál a végügyféllel?",
          a: "Az ügynökség. Minden kérdés és visszajelzés az ügynökségen keresztül jut el hozzánk, és a válasz is ezen az úton megy vissza.",
        },
        {
          q: "Mi történik a hibával élesítés után?",
          a: "Az átadástól számított 6 hónapig díjmentesen javítjuk a nekünk felróható működési hibákat. A pontos feltételeket az Általános Szerződési Feltételek 12. pontja tartalmazza.",
        },
        {
          q: "Mekkora kapacitást tudtok vállalni?",
          a: "Fejlesztőnként heti 30 órát, tehát ketten összesen heti 60 órát. A konkrét projektre lekötött óraszámot az ajánlat rögzíti.",
        },
        {
          q: "Miben más ez, mint felvenni egy szabadúszót?",
          a: "A szabadúszó feladatokat szállít. A partner a technikai eredményért felel: beépül az ügynökség folyamatába, maga adja és tartja a becslést, és karbantartható kódot ad át, amelyen utána más is tud dolgozni.",
        },
      ],
    },
    cta: {
      title: "Beszéljünk egy konkrét feladatról",
      description:
        "Nem kell kész briefel érkezni. Egy rövid hívásból is kiderül, hogy tudunk-e segíteni, és hogy van-e rá szabad kapacitásunk.",
      primary: "Írj nekünk",
      // secondary_before: "Vagy írj közvetlenül: ",
    },
  },
  case_studies: {
    badge: "Referencia",
    back_label: "Vissza a referenciákhoz",
    visit_label: "Az oldal megtekintése",
    task_title: "A feladat",
    features_title: "Mit tartalmaz a rendszer",
    result_title: "Az eredmény",
    tech_title: "Technikai megvalósítás",
    items: {
      dikorn: {
        title: "Dikorn",
        category: "Weboldal",
        summary:
          "Egy dunakeszi korfballműhely kétnyelvű weboldala, ahol a csapat, a mérések, a kutatás és az innováció egy helyen érhető el.",
        task: [
          "A DIKORN (Dunakeszi International Korfball Research Network) nyitott, nemzetközi sporttudományos és szakmai hálózat, amely a korfball fejlődéséért dolgozik.",
          "Az oldal egyszerre szól a szülőknek és a játékosoknak, akik edzést keresnek, és a szakmának, amelyet a kutatások érdekelnek. Mindez magyarul és angolul is elérhető.",
        ],
        features: [
          {
            title: "Mars42 kihívás",
            desc: "Az edzéseken lefutott sprintek távja összeadódik, és egy útvonalon látszik, hol tart a csapat a Dunakeszi és Drachten közötti 1392 kilométeren.",
          },
          {
            title: "Kutatási anyagok",
            desc: "A kutatási témák áttekintése, az első tanulmány pedig PDF-ben letölthető.",
          },
          {
            title: "KORFPROOF társasjáték",
            desc: "Letölthető társasjáték a sérülések megelőzéséről, mellette 12 terület gyakorlatokkal és tanácsokkal.",
          },
          {
            title: "Csapat és edzésidők",
            desc: "Korosztályonként látszik, mikor és hol van edzés, az U9-től a szülői korfballig.",
          },
          {
            title: "Adatvédelem",
            desc: "Az oldal nem használ sütiket és látogatáselemzést, a térkép pedig csak kattintásra töltődik be.",
          },
        ],
        result: [
          "Az oldal elkészült és elérhető a dikorn.hu címen, magyar és angol nyelven.",
        ],
        tech: [] as string[],
      },
      "vibe-vaults": {
        title: "Vibe-Vaults",
        category: "Saját SaaS termék",
        summary:
          "Saját SaaS termékünk: visszajelzés-gyűjtő widget ügynökségeknek, azonosítással, jogosultságkezeléssel és előfizetés-kezeléssel.",
        task: [
          "A Vibe-Vaults a DEV DUO saját terméke, nem ügyfélmegbízás. A fejlesztést mi kezdeményeztük, mi terveztük és mi is üzemeltetjük.",
          "A termék egy beágyazható visszajelzés-gyűjtő widget, amelyet ügynökségek helyeznek el az általuk készített oldalakon. A beérkező visszajelzések egy közös kezelőfelületre futnak be.",
        ],
        features: [
          {
            title: "Azonosítás és jogosultságkezelés",
            desc: "Felhasználói fiókok, bejelentkezés és szerepkör alapú jogosultságkezelés.",
          },
          {
            title: "Valós idejű funkciók",
            desc: "A beérkező visszajelzések oldalfrissítés nélkül, azonnal megjelennek a felületen.",
          },
          {
            title: "Kezelőfelület",
            desc: "Összesítő felület, ahol a visszajelzések áttekinthetők és kezelhetők.",
          },
          {
            title: "Előfizetés-kezelés",
            desc: "Előfizetési csomagok kezelése a terméken belül.",
          },
        ],
        result: [
          "A termék elkészült és elérhető a vibe-vaults.com címen.",
          "A rendszer több, egymásra épülő réteget tartalmaz: azonosítást, jogosultságkezelést, valós idejű adatfrissítést, kezelőfelületet és előfizetés-kezelést. Ügynökségi szempontból ez azt mutatja meg, hogy nem csak bemutatkozó oldalt, hanem több rétegű alkalmazást is végig tudunk vinni.",
        ],
        // A technikai megvalósítás pontjait kézzel töltjük ki. Amíg a tömb üres,
        // a szekció nem jelenik meg az oldalon.
        tech: [] as string[],
      },
      "tar-engineering": {
        title: "Tar Engineering",
        category: "Ipari weboldal",
        summary:
          "Gépgyártással foglalkozó vállalat kétnyelvű bemutatkozó weboldala Nuxt.js alapon.",
        task: [
          "A Tar Engineering gépgyártással foglalkozó vállalat. A feladat egy kétnyelvű bemutatkozó weboldal elkészítése volt, amely magyar és angol nyelven is elérhető.",
        ],
        features: [] as { title: string; desc: string }[],
        result: [
          "Az oldal elkészült és él a tarengineering.hu címen. A tartalom mindkét nyelven elérhető, a megvalósítás Nuxt.js alapon készült.",
        ],
        tech: [] as string[],
      },
    },
  },
};
