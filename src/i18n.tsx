import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

export const LANGUAGES = [
  { code: "en", name: "English", short: "EN" },
  { code: "af", name: "Afrikaans", short: "AF" },
  { code: "zu", name: "isiZulu", short: "ZU" },
  { code: "xh", name: "isiXhosa", short: "XH" },
  { code: "es", name: "Español", short: "ES" },
  { code: "fr", name: "Français", short: "FR" },
  { code: "pt", name: "Português", short: "PT" },
  { code: "de", name: "Deutsch", short: "DE" },
  { code: "zh", name: "简体中文", short: "中文" },
  { code: "ja", name: "日本語", short: "日本" },
] as const;

export type LanguageCode = (typeof LANGUAGES)[number]["code"];

const LANGUAGE_STORAGE_KEY = "wildquest-language";

const CATALOGS: Partial<Record<LanguageCode, Readonly<Record<string, string>>>> = {
  af: {
    Home: "Tuis", Spot: "Soek", Rankings: "Ranglys", Collection: "Versameling", Group: "Groep",
    "SOUTH AFRICAN WILDLIFE": "SUID-AFRIKAANSE WILDLIFE", "Turn your game drive into a competition.": "Maak jou wildrit 'n kompetisie.",
    "Create Game": "Skep speletjie", "Join Game": "Sluit by speletjie aan", "My Profile": "My profiel", Back: "Terug",
    "App language": "Toepassingstaal", "Choose a language": "Kies 'n taal", "Tracker name": "Spoorsnyer se naam", "Save Name": "Stoor naam",
    "Back to My Game": "Terug na my speletjie", "Device ID": "Toestel-ID", "Your progress is tied to this device, so no sign-up is needed.": "Jou vordering is aan hierdie toestel gekoppel; registrasie is nie nodig nie.",
    "Profile picture saved": "Profielfoto gestoor", "Profile picture removed": "Profielfoto verwyder", "Photo too large to save on this device": "Foto is te groot om op hierdie toestel te stoor", "Enter a name first": "Voer eers 'n naam in", "Name saved": "Naam gestoor",
    "Your Group Score": "Jou groep se telling", "Your Score": "Jou telling", "Team play — points go to": "Spanspel — punte gaan aan", personal: "persoonlik", "Animals spotted": "Diere raakgesien", "Safari feed": "Safari-stroom",
    "Filter by player": "Filtreer volgens speler", "All players": "Alle spelers", "Filter by animal": "Filtreer volgens dier", "All animals": "Alle diere", "Newest first": "Nuutste eerste", "Oldest first": "Oudste eerste",
    "No sightings yet — be the first to spot something.": "Nog geen waarnemings nie — wees die eerste om iets raak te sien.", "No sightings match those filters.": "Geen waarnemings pas by dié filters nie.", someone: "iemand", "Spot Animal": "Soek dier", Ranks: "Ranglys",
    "Progress & Achievements": "Vordering en prestasies", "Can't find your animal?": "Kry jy nie jou dier nie?", "Host Dashboard": "Gasheer-paneel", "End the game for everyone?": "Beëindig die speletjie vir almal?", "Could not end the game": "Kon nie die speletjie beëindig nie", "End Game": "Beëindig speletjie",
    "Search animals…": "Soek diere…", All: "Alles", "Tap a species, then take a live photo. Only AI-verified sightings score points on the leaderboard.": "Kies 'n spesie en neem 'n regstreekse foto. Slegs KI-geverifieerde waarnemings verdien ranglyspunte.", "No animals match that search.": "Geen diere pas by dié soektog nie.", "Take a photo and let AI identify the species.": "Neem 'n foto en laat KI die spesie identifiseer.",
    Offline: "Vanlyn", "everything you do is saved on your phone": "alles wat jy doen, word op jou foon gestoor", "Syncing": "Sinkroniseer", "offline sighting": "vanlyn-waarneming", "offline sightings": "vanlyn-waarnemings", waiting: "wag", "Scores last updated": "Tellings laas opgedateer",
    "Live Rankings": "Regstreekse ranglys", "My Collection": "My versameling", "My Group": "My groep", "Identify an Animal": "Identifiseer 'n dier", Progress: "Vordering",
  },
  zu: {
    Home: "Ekhaya", Spot: "Bona", Rankings: "Amazinga", Collection: "Iqoqo", Group: "Iqembu",
    "SOUTH AFRICAN WILDLIFE": "IZILWANE ZASENDLE ZASENINGIZIMU AFRIKA", "Turn your game drive into a competition.": "Yenza uhambo lwakho lokubuka izilwane lube umncintiswano.",
    "Create Game": "Dala umdlalo", "Join Game": "Joyina umdlalo", "My Profile": "Iphrofayela yami", Back: "Emuva",
    "App language": "Ulimi lohlelo", "Choose a language": "Khetha ulimi", "Tracker name": "Igama lomlandeli", "Save Name": "Londoloza igama",
    "Back to My Game": "Buyela emdlalweni wami", "Device ID": "I-ID yedivayisi", "Your progress is tied to this device, so no sign-up is needed.": "Inqubekelaphambili yakho igcinwa kule divayisi; awudingi ukubhalisa.",
    "Profile picture saved": "Isithombe sephrofayela silondoloziwe", "Profile picture removed": "Isithombe sephrofayela sisusiwe", "Photo too large to save on this device": "Isithombe sikhulu kakhulu ukuthi singagcinwa kule divayisi", "Enter a name first": "Faka igama kuqala", "Name saved": "Igama lilondoloziwe",
    "Your Group Score": "Amaphuzu eqembu lakho", "Your Score": "Amaphuzu akho", "Team play — points go to": "Ukudlala njengeqembu — amaphuzu aya ku", personal: "awakho", "Animals spotted": "Izilwane ezibonwe", "Safari feed": "Okubonwe ohambweni",
    "Filter by player": "Hlunga ngomdlali", "All players": "Bonke abadlali", "Filter by animal": "Hlunga ngesilwane", "All animals": "Zonke izilwane", "Newest first": "Okusha kuqala", "Oldest first": "Okudala kuqala",
    "No sightings yet — be the first to spot something.": "Akukho okubonwe okwamanje — yiba ngowokuqala ukubona isilwane.", "No sightings match those filters.": "Akukho okubonwe okuhambisana nalezi zihlungi.", someone: "othile", "Spot Animal": "Bona isilwane", Ranks: "Amazinga",
    "Progress & Achievements": "Inqubekelaphambili nezimpumelelo", "Can't find your animal?": "Awusitholi isilwane sakho?", "Host Dashboard": "Iphaneli yomphathi", "End the game for everyone?": "Uqede umdlalo wawo wonke umuntu?", "Could not end the game": "Umdlalo awuqedwanga", "End Game": "Qeda umdlalo",
    "Search animals…": "Sesha izilwane…", All: "Konke", "Tap a species, then take a live photo. Only AI-verified sightings score points on the leaderboard.": "Khetha uhlobo lwesilwane bese uthatha isithombe esibukhoma. Okubonwe okuqinisekiswe yi-AI kuphela okuthola amaphuzu.", "No animals match that search.": "Azikho izilwane ezihambisana nalolo sesho.", "Take a photo and let AI identify the species.": "Thatha isithombe bese i-AI ihlonza uhlobo lwesilwane.",
    Offline: "Awuxhunyiwe", "everything you do is saved on your phone": "konke okwenzayo kugcinwa ocingweni lwakho", "Syncing": "Kuyavumelaniswa", "offline sighting": "okubonwe ngaphandle kwe-inthanethi", "offline sightings": "okubonwe ngaphandle kwe-inthanethi", waiting: "kulindile", "Scores last updated": "Amaphuzu agcine ukubuyekezwa",
    "Live Rankings": "Amazinga abukhoma", "My Collection": "Iqoqo lami", "My Group": "Iqembu lami", "Identify an Animal": "Thola uhlobo lwesilwane", Progress: "Inqubekelaphambili",
  },
  xh: {
    Home: "Ekhaya", Spot: "Bona", Rankings: "Amanqanaba", Collection: "Ingqokelela", Group: "Iqela",
    "SOUTH AFRICAN WILDLIFE": "IZILWANYANA ZASEMAHLATHINI ZASEMZANTSI AFRIKA", "Turn your game drive into a competition.": "Guqula uhambo lwakho lokubukela izilwanyana lube lukhuphiswano.",
    "Create Game": "Yenza umdlalo", "Join Game": "Joyina umdlalo", "My Profile": "Iprofayile yam", Back: "Buyela",
    "App language": "Ulwimi losetyenziso", "Choose a language": "Khetha ulwimi", "Tracker name": "Igama lomlandeli", "Save Name": "Gcina igama",
    "Back to My Game": "Buyela kumdlalo wam", "Device ID": "Isazisi sesixhobo", "Your progress is tied to this device, so no sign-up is needed.": "Inkqubela yakho igcinwa kwesi sixhobo; akukho mfuneko yokubhalisa.",
    "Profile picture saved": "Umfanekiso weprofayile ugciniwe", "Profile picture removed": "Umfanekiso weprofayile ususiwe", "Photo too large to save on this device": "Ifoto inkulu kakhulu ukuba ingagcinwa kwesi sixhobo", "Enter a name first": "Faka igama kuqala", "Name saved": "Igama ligciniwe",
    "Your Group Score": "Amanqaku eqela lakho", "Your Score": "Amanqaku akho", "Team play — points go to": "Umdlalo weqela — amanqaku aya ku", personal: "awakho", "Animals spotted": "Izilwanyana eziboniweyo", "Safari feed": "Izinto ezibonwe kuhambo",
    "Filter by player": "Hluza ngomdlali", "All players": "Bonke abadlali", "Filter by animal": "Hluza ngesilwanyana", "All animals": "Zonke izilwanyana", "Newest first": "Ezintsha kuqala", "Oldest first": "Ezindala kuqala",
    "No sightings yet — be the first to spot something.": "Akukho nto iboniweyo — yiba ngowokuqala ukubona isilwanyana.", "No sightings match those filters.": "Akukho zinto zibonwayo ezihambelana nezihluzi.", someone: "umntu", "Spot Animal": "Bona isilwanyana", Ranks: "Amanqanaba",
    "Progress & Achievements": "Inkqubela nempumelelo", "Can't find your animal?": "Awusifumani isilwanyana sakho?", "Host Dashboard": "Iphaneli yomququzeleli", "End the game for everyone?": "Ugqibe umdlalo wabo bonke?", "Could not end the game": "Akukwazekanga ukugqiba umdlalo", "End Game": "Gqiba umdlalo",
    "Search animals…": "Khangela izilwanyana…", All: "Zonke", "Tap a species, then take a live photo. Only AI-verified sightings score points on the leaderboard.": "Khetha uhlobo lwesilwanyana uze uthathe ifoto ephilayo. Zibonwa eziqinisekiswe yi-AI kuphela ezifumana amanqaku.", "No animals match that search.": "Akukho zilwanyana zihambelana nolo phando.", "Take a photo and let AI identify the species.": "Thatha ifoto uze uvumele i-AI ichonge uhlobo lwesilwanyana.",
    Offline: "Awukho kwi-intanethi", "everything you do is saved on your phone": "yonke into oyenzayo igcinwa kwifowuni yakho", "Syncing": "Iyadityaniswa", "offline sighting": "into ebonwe ngaphandle kwe-intanethi", "offline sightings": "izinto ezibonwe ngaphandle kwe-intanethi", waiting: "ilindile", "Scores last updated": "Amanqaku agqityelwe ukuhlaziywa",
    "Live Rankings": "Amanqanaba aphilayo", "My Collection": "Ingqokelela yam", "My Group": "Iqela lam", "Identify an Animal": "Chonga isilwanyana", Progress: "Inkqubela",
  },
  es: {
    Home: "Inicio", Spot: "Avistar", Rankings: "Clasificación", Collection: "Colección", Group: "Grupo",
    "SOUTH AFRICAN WILDLIFE": "FAUNA DE SUDÁFRICA", "Turn your game drive into a competition.": "Convierte tu safari en una competición.",
    "Create Game": "Crear partida", "Join Game": "Unirse a una partida", "My Profile": "Mi perfil", Back: "Volver",
    "App language": "Idioma de la aplicación", "Choose a language": "Elige un idioma", "Tracker name": "Nombre del rastreador", "Save Name": "Guardar nombre",
    "Back to My Game": "Volver a mi partida", "Device ID": "ID del dispositivo", "Your progress is tied to this device, so no sign-up is needed.": "Tu progreso se guarda en este dispositivo; no necesitas registrarte.",
    "Profile picture saved": "Foto de perfil guardada", "Profile picture removed": "Foto de perfil eliminada", "Photo too large to save on this device": "La foto es demasiado grande para guardarla en este dispositivo", "Enter a name first": "Introduce un nombre primero", "Name saved": "Nombre guardado",
    "Your Group Score": "Puntuación de tu grupo", "Your Score": "Tu puntuación", "Team play — points go to": "Juego en equipo: los puntos van a", personal: "personal", "Animals spotted": "Animales avistados", "Safari feed": "Actividad del safari",
    "Filter by player": "Filtrar por jugador", "All players": "Todos los jugadores", "Filter by animal": "Filtrar por animal", "All animals": "Todos los animales", "Newest first": "Más recientes", "Oldest first": "Más antiguos",
    "No sightings yet — be the first to spot something.": "Aún no hay avistamientos: sé quien vea el primero.", "No sightings match those filters.": "Ningún avistamiento coincide con esos filtros.", someone: "alguien", "Spot Animal": "Avistar animal", Ranks: "Clasificación",
    "Progress & Achievements": "Progreso y logros", "Can't find your animal?": "¿No encuentras tu animal?", "Host Dashboard": "Panel del anfitrión", "End the game for everyone?": "¿Terminar la partida para todos?", "Could not end the game": "No se pudo terminar la partida", "End Game": "Terminar partida",
    "Search animals…": "Buscar animales…", All: "Todos", "Tap a species, then take a live photo. Only AI-verified sightings score points on the leaderboard.": "Elige una especie y toma una foto en directo. Solo los avistamientos verificados por IA suman puntos.", "No animals match that search.": "Ningún animal coincide con la búsqueda.", "Take a photo and let AI identify the species.": "Toma una foto y deja que la IA identifique la especie.",
    Offline: "Sin conexión", "everything you do is saved on your phone": "todo lo que hagas se guarda en tu teléfono", "Syncing": "Sincronizando", "offline sighting": "avistamiento sin conexión", "offline sightings": "avistamientos sin conexión", waiting: "pendientes", "Scores last updated": "Puntuaciones actualizadas",
    "Live Rankings": "Clasificación en directo", "My Collection": "Mi colección", "My Group": "Mi grupo", "Identify an Animal": "Identificar un animal", Progress: "Progreso",
  },
  fr: {
    Home: "Accueil", Spot: "Observer", Rankings: "Classement", Collection: "Collection", Group: "Groupe",
    "SOUTH AFRICAN WILDLIFE": "FAUNE SUD-AFRICAINE", "Turn your game drive into a competition.": "Transformez votre safari en compétition.",
    "Create Game": "Créer une partie", "Join Game": "Rejoindre une partie", "My Profile": "Mon profil", Back: "Retour",
    "App language": "Langue de l’application", "Choose a language": "Choisir une langue", "Tracker name": "Nom du pisteur", "Save Name": "Enregistrer le nom",
    "Back to My Game": "Retour à ma partie", "Device ID": "Identifiant de l’appareil", "Your progress is tied to this device, so no sign-up is needed.": "Votre progression est enregistrée sur cet appareil ; aucune inscription n’est nécessaire.",
    "Profile picture saved": "Photo de profil enregistrée", "Profile picture removed": "Photo de profil supprimée", "Photo too large to save on this device": "La photo est trop volumineuse pour cet appareil", "Enter a name first": "Saisissez d’abord un nom", "Name saved": "Nom enregistré",
    "Your Group Score": "Score de votre groupe", "Your Score": "Votre score", "Team play — points go to": "Jeu en équipe — les points vont à", personal: "personnels", "Animals spotted": "Animaux repérés", "Safari feed": "Fil du safari",
    "Filter by player": "Filtrer par joueur", "All players": "Tous les joueurs", "Filter by animal": "Filtrer par animal", "All animals": "Tous les animaux", "Newest first": "Plus récents", "Oldest first": "Plus anciens",
    "No sightings yet — be the first to spot something.": "Aucune observation pour l’instant — soyez le premier à repérer un animal.", "No sightings match those filters.": "Aucune observation ne correspond à ces filtres.", someone: "quelqu’un", "Spot Animal": "Repérer un animal", Ranks: "Classement",
    "Progress & Achievements": "Progression et succès", "Can't find your animal?": "Vous ne trouvez pas votre animal ?", "Host Dashboard": "Tableau de l’hôte", "End the game for everyone?": "Terminer la partie pour tout le monde ?", "Could not end the game": "Impossible de terminer la partie", "End Game": "Terminer la partie",
    "Search animals…": "Rechercher des animaux…", All: "Tout", "Tap a species, then take a live photo. Only AI-verified sightings score points on the leaderboard.": "Choisissez une espèce, puis prenez une photo en direct. Seules les observations vérifiées par l’IA rapportent des points.", "No animals match that search.": "Aucun animal ne correspond à cette recherche.", "Take a photo and let AI identify the species.": "Prenez une photo et laissez l’IA identifier l’espèce.",
    Offline: "Hors ligne", "everything you do is saved on your phone": "tout ce que vous faites est enregistré sur votre téléphone", "Syncing": "Synchronisation", "offline sighting": "observation hors ligne", "offline sightings": "observations hors ligne", waiting: "en attente", "Scores last updated": "Scores mis à jour",
    "Live Rankings": "Classement en direct", "My Collection": "Ma collection", "My Group": "Mon groupe", "Identify an Animal": "Identifier un animal", Progress: "Progression",
  },
  pt: {
    Home: "Início", Spot: "Avistar", Rankings: "Classificação", Collection: "Coleção", Group: "Grupo",
    "SOUTH AFRICAN WILDLIFE": "FAUNA SUL-AFRICANA", "Turn your game drive into a competition.": "Transforme seu safári em uma competição.",
    "Create Game": "Criar jogo", "Join Game": "Entrar no jogo", "My Profile": "Meu perfil", Back: "Voltar",
    "App language": "Idioma do aplicativo", "Choose a language": "Escolha um idioma", "Tracker name": "Nome do rastreador", "Save Name": "Salvar nome",
    "Back to My Game": "Voltar ao meu jogo", "Device ID": "ID do dispositivo", "Your progress is tied to this device, so no sign-up is needed.": "Seu progresso fica neste dispositivo; não é necessário se cadastrar.",
    "Profile picture saved": "Foto do perfil salva", "Profile picture removed": "Foto do perfil removida", "Photo too large to save on this device": "A foto é grande demais para salvar neste dispositivo", "Enter a name first": "Digite um nome primeiro", "Name saved": "Nome salvo",
    "Your Group Score": "Pontuação do seu grupo", "Your Score": "Sua pontuação", "Team play — points go to": "Jogo em equipe — os pontos vão para", personal: "pessoal", "Animals spotted": "Animais avistados", "Safari feed": "Atividade do safári",
    "Filter by player": "Filtrar por jogador", "All players": "Todos os jogadores", "Filter by animal": "Filtrar por animal", "All animals": "Todos os animais", "Newest first": "Mais recentes", "Oldest first": "Mais antigos",
    "No sightings yet — be the first to spot something.": "Ainda não há avistamentos — seja o primeiro a encontrar um animal.", "No sightings match those filters.": "Nenhum avistamento corresponde a esses filtros.", someone: "alguém", "Spot Animal": "Avistar animal", Ranks: "Classificação",
    "Progress & Achievements": "Progresso e conquistas", "Can't find your animal?": "Não encontrou seu animal?", "Host Dashboard": "Painel do anfitrião", "End the game for everyone?": "Encerrar o jogo para todos?", "Could not end the game": "Não foi possível encerrar o jogo", "End Game": "Encerrar jogo",
    "Search animals…": "Buscar animais…", All: "Todos", "Tap a species, then take a live photo. Only AI-verified sightings score points on the leaderboard.": "Escolha uma espécie e tire uma foto ao vivo. Só avistamentos verificados por IA valem pontos.", "No animals match that search.": "Nenhum animal corresponde à busca.", "Take a photo and let AI identify the species.": "Tire uma foto e deixe a IA identificar a espécie.",
    Offline: "Sem conexão", "everything you do is saved on your phone": "tudo o que você fizer será salvo no seu celular", "Syncing": "Sincronizando", "offline sighting": "avistamento offline", "offline sightings": "avistamentos offline", waiting: "aguardando", "Scores last updated": "Pontuações atualizadas",
    "Live Rankings": "Classificação ao vivo", "My Collection": "Minha coleção", "My Group": "Meu grupo", "Identify an Animal": "Identificar um animal", Progress: "Progresso",
  },
  de: {
    Home: "Start", Spot: "Entdecken", Rankings: "Rangliste", Collection: "Sammlung", Group: "Gruppe",
    "SOUTH AFRICAN WILDLIFE": "SÜDAFRIKANISCHE WILDTIERE", "Turn your game drive into a competition.": "Mach deine Safari zu einem Wettbewerb.",
    "Create Game": "Spiel erstellen", "Join Game": "Spiel beitreten", "My Profile": "Mein Profil", Back: "Zurück",
    "App language": "App-Sprache", "Choose a language": "Sprache auswählen", "Tracker name": "Name des Fährtenlesers", "Save Name": "Namen speichern",
    "Back to My Game": "Zurück zu meinem Spiel", "Device ID": "Geräte-ID", "Your progress is tied to this device, so no sign-up is needed.": "Dein Fortschritt bleibt auf diesem Gerät; eine Anmeldung ist nicht nötig.",
    "Profile picture saved": "Profilbild gespeichert", "Profile picture removed": "Profilbild entfernt", "Photo too large to save on this device": "Das Foto ist zu groß für dieses Gerät", "Enter a name first": "Gib zuerst einen Namen ein", "Name saved": "Name gespeichert",
    "Your Group Score": "Punktzahl deiner Gruppe", "Your Score": "Deine Punktzahl", "Team play — points go to": "Teamspiel — Punkte gehen an", personal: "persönlich", "Animals spotted": "Entdeckte Tiere", "Safari feed": "Safari-Feed",
    "Filter by player": "Nach Spieler filtern", "All players": "Alle Spieler", "Filter by animal": "Nach Tier filtern", "All animals": "Alle Tiere", "Newest first": "Neueste zuerst", "Oldest first": "Älteste zuerst",
    "No sightings yet — be the first to spot something.": "Noch keine Sichtungen — entdecke als Erste:r ein Tier.", "No sightings match those filters.": "Keine Sichtungen passen zu diesen Filtern.", someone: "jemand", "Spot Animal": "Tier entdecken", Ranks: "Rangliste",
    "Progress & Achievements": "Fortschritt und Erfolge", "Can't find your animal?": "Findest du dein Tier nicht?", "Host Dashboard": "Gastgeber-Dashboard", "End the game for everyone?": "Das Spiel für alle beenden?", "Could not end the game": "Das Spiel konnte nicht beendet werden", "End Game": "Spiel beenden",
    "Search animals…": "Tiere suchen…", All: "Alle", "Tap a species, then take a live photo. Only AI-verified sightings score points on the leaderboard.": "Wähle eine Art und mache ein Live-Foto. Nur KI-bestätigte Sichtungen bringen Ranglistenpunkte.", "No animals match that search.": "Keine Tiere passen zu dieser Suche.", "Take a photo and let AI identify the species.": "Mach ein Foto und lass die KI die Art bestimmen.",
    Offline: "Offline", "everything you do is saved on your phone": "alles wird auf deinem Handy gespeichert", "Syncing": "Synchronisiere", "offline sighting": "Offline-Sichtung", "offline sightings": "Offline-Sichtungen", waiting: "ausstehend", "Scores last updated": "Punktestand zuletzt aktualisiert",
    "Live Rankings": "Live-Rangliste", "My Collection": "Meine Sammlung", "My Group": "Meine Gruppe", "Identify an Animal": "Tier bestimmen", Progress: "Fortschritt",
  },
  zh: {
    Home: "首页", Spot: "发现", Rankings: "排行榜", Collection: "收藏", Group: "小组",
    "SOUTH AFRICAN WILDLIFE": "南非野生动物", "Turn your game drive into a competition.": "让您的野生动物之旅变成一场比赛。",
    "Create Game": "创建游戏", "Join Game": "加入游戏", "My Profile": "我的资料", Back: "返回",
    "App language": "应用语言", "Choose a language": "选择语言", "Tracker name": "追踪者名称", "Save Name": "保存名称",
    "Back to My Game": "返回我的游戏", "Device ID": "设备编号", "Your progress is tied to this device, so no sign-up is needed.": "您的进度保存在此设备上，无需注册。",
    "Profile picture saved": "头像已保存", "Profile picture removed": "头像已移除", "Photo too large to save on this device": "照片太大，无法保存在此设备上", "Enter a name first": "请先输入名称", "Name saved": "名称已保存",
    "Your Group Score": "小组得分", "Your Score": "你的得分", "Team play — points go to": "团队模式 — 积分归", personal: "个人", "Animals spotted": "已发现的动物", "Safari feed": "Safari动态",
    "Filter by player": "按玩家筛选", "All players": "所有玩家", "Filter by animal": "按动物筛选", "All animals": "所有动物", "Newest first": "最新优先", "Oldest first": "最早优先",
    "No sightings yet — be the first to spot something.": "还没有发现记录，来发现第一只动物吧。", "No sightings match those filters.": "没有符合筛选条件的记录。", someone: "有人", "Spot Animal": "发现动物", Ranks: "排行",
    "Progress & Achievements": "进度与成就", "Can't find your animal?": "找不到要找的动物？", "Host Dashboard": "主持人面板", "End the game for everyone?": "要为所有人结束游戏吗？", "Could not end the game": "无法结束游戏", "End Game": "结束游戏",
    "Search animals…": "搜索动物…", All: "全部", "Tap a species, then take a live photo. Only AI-verified sightings score points on the leaderboard.": "选择一个物种并拍摄现场照片。只有经AI验证的发现才能获得排行榜积分。", "No animals match that search.": "没有符合搜索条件的动物。", "Take a photo and let AI identify the species.": "拍一张照片，让AI识别物种。",
    Offline: "离线", "everything you do is saved on your phone": "您的操作都会保存在手机上", "Syncing": "正在同步", "offline sighting": "条离线发现", "offline sightings": "条离线发现", waiting: "等待中", "Scores last updated": "分数上次更新于",
    "Live Rankings": "实时排行榜", "My Collection": "我的收藏", "My Group": "我的小组", "Identify an Animal": "识别动物", Progress: "进度",
  },
  ja: {
    Home: "ホーム", Spot: "発見", Rankings: "ランキング", Collection: "コレクション", Group: "グループ",
    "SOUTH AFRICAN WILDLIFE": "南アフリカの野生動物", "Turn your game drive into a competition.": "サファリドライブを競争に変えよう。",
    "Create Game": "ゲームを作成", "Join Game": "ゲームに参加", "My Profile": "プロフィール", Back: "戻る",
    "App language": "アプリの言語", "Choose a language": "言語を選択", "Tracker name": "プレイヤー名", "Save Name": "名前を保存",
    "Back to My Game": "ゲームに戻る", "Device ID": "端末ID", "Your progress is tied to this device, so no sign-up is needed.": "進行状況はこの端末に保存されるため、登録は不要です。",
    "Profile picture saved": "プロフィール画像を保存しました", "Profile picture removed": "プロフィール画像を削除しました", "Photo too large to save on this device": "写真が大きすぎてこの端末に保存できません", "Enter a name first": "先に名前を入力してください", "Name saved": "名前を保存しました",
    "Your Group Score": "グループスコア", "Your Score": "自分のスコア", "Team play — points go to": "チームプレイ — ポイントの加算先：", personal: "個人", "Animals spotted": "発見した動物", "Safari feed": "サファリフィード",
    "Filter by player": "プレイヤーで絞り込む", "All players": "すべてのプレイヤー", "Filter by animal": "動物で絞り込む", "All animals": "すべての動物", "Newest first": "新しい順", "Oldest first": "古い順",
    "No sightings yet — be the first to spot something.": "まだ発見記録はありません。最初の動物を見つけましょう。", "No sightings match those filters.": "条件に一致する発見記録はありません。", someone: "プレイヤー", "Spot Animal": "動物を発見", Ranks: "順位",
    "Progress & Achievements": "進行状況と実績", "Can't find your animal?": "探している動物が見つかりませんか？", "Host Dashboard": "ホスト画面", "End the game for everyone?": "全員のゲームを終了しますか？", "Could not end the game": "ゲームを終了できませんでした", "End Game": "ゲームを終了",
    "Search animals…": "動物を検索…", All: "すべて", "Tap a species, then take a live photo. Only AI-verified sightings score points on the leaderboard.": "種類を選び、撮影してください。AIが確認した発見のみランキングに加算されます。", "No animals match that search.": "検索に一致する動物はありません。", "Take a photo and let AI identify the species.": "写真を撮ってAIに種類を識別させましょう。",
    Offline: "オフライン", "everything you do is saved on your phone": "操作内容はすべて端末に保存されます", "Syncing": "同期中", "offline sighting": "件のオフライン発見", "offline sightings": "件のオフライン発見", waiting: "待機中", "Scores last updated": "スコア更新：",
    "Live Rankings": "リアルタイムランキング", "My Collection": "コレクション", "My Group": "自分のグループ", "Identify an Animal": "動物を識別", Progress: "進行状況",
  },
};

export function isLanguageCode(value: string): value is LanguageCode {
  return LANGUAGES.some((language) => language.code === value);
}

export function translate(language: LanguageCode, phrase: string): string {
  return CATALOGS[language]?.[phrase] ?? phrase;
}

interface LanguageContextValue {
  language: LanguageCode;
  setLanguage: (language: LanguageCode) => void;
  t: (phrase: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>("en");

  useEffect(() => {
    try {
      const savedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (savedLanguage && isLanguageCode(savedLanguage)) setLanguageState(savedLanguage);
    } catch {
      // The app remains usable if local storage is unavailable.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = "ltr";
  }, [language]);

  const setLanguage = useCallback((nextLanguage: LanguageCode) => {
    setLanguageState(nextLanguage);
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLanguage);
    } catch {
      // Keep the current selection for this visit even if it cannot be saved.
    }
  }, []);

  const t = useCallback((phrase: string) => translate(language, phrase), [language]);
  const value = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}