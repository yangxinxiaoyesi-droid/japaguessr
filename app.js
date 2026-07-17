(() => {
  "use strict";

  const TOTAL_ROUNDS = 5;
  const MAX_SCORE_PER_ROUND = 5000;
  const SEARCH_RADIUS_METERS = 35000;
  const BEST_SCORE_KEY = "soloStreetGuessJapanBestScore";

    // 47都道府県を均等に抽選するための出題エリア。
    // 各都道府県を先に1つ選び、その県内の候補地点周辺からランダム出題する。
    const PREFECTURE_AREAS = [
        {
            name: "北海道", radius: 45000, points: [
                { lat: 43.061771, lng: 141.354451 }, // 札幌
                { lat: 41.768793, lng: 140.728810 }, // 函館
                { lat: 43.770883, lng: 142.365008 }, // 旭川
                { lat: 42.984854, lng: 144.381356 }  // 釧路
            ]
        },

        {
            name: "青森県", radius: 30000, points: [
                { lat: 40.822072, lng: 140.747365 },
                { lat: 40.512284, lng: 141.488399 },
                { lat: 40.603124, lng: 140.463922 }
            ]
        },

        {
            name: "岩手県", radius: 35000, points: [
                { lat: 39.703619, lng: 141.152684 },
                { lat: 39.641420, lng: 141.957139 },
                { lat: 39.082132, lng: 141.708517 }
            ]
        },

        {
            name: "宮城県", radius: 30000, points: [
                { lat: 38.268215, lng: 140.869356 },
                { lat: 38.434480, lng: 141.302917 },
                { lat: 38.758760, lng: 140.719670 }
            ]
        },

        {
            name: "秋田県", radius: 30000, points: [
                { lat: 39.718614, lng: 140.102364 },
                { lat: 40.271620, lng: 140.564620 },
                { lat: 39.453080, lng: 140.475380 }
            ]
        },

        {
            name: "山形県", radius: 30000, points: [
                { lat: 38.240436, lng: 140.363633 },
                { lat: 38.914433, lng: 139.836515 },
                { lat: 37.922240, lng: 140.116780 }
            ]
        },

        {
            name: "福島県", radius: 35000, points: [
                { lat: 37.760834, lng: 140.474728 },
                { lat: 37.494761, lng: 139.929810 },
                { lat: 37.050505, lng: 140.887743 }
            ]
        },

        {
            name: "茨城県", radius: 30000, points: [
                { lat: 36.365912, lng: 140.471183 },
                { lat: 36.082508, lng: 140.076642 },
                { lat: 35.911584, lng: 140.050365 }
            ]
        },

        {
            name: "栃木県", radius: 30000, points: [
                { lat: 36.555112, lng: 139.882807 },
                { lat: 36.719899, lng: 139.698216 },
                { lat: 36.314671, lng: 139.800130 }
            ]
        },

        {
            name: "群馬県", radius: 30000, points: [
                { lat: 36.389482, lng: 139.063428 },
                { lat: 36.321908, lng: 139.003293 },
                { lat: 36.645625, lng: 138.999180 }
            ]
        },

        {
            name: "埼玉県", radius: 25000, points: [
                { lat: 35.861729, lng: 139.645482 },
                { lat: 35.925101, lng: 139.485793 },
                { lat: 36.147309, lng: 139.388645 }
            ]
        },

        {
            name: "千葉県", radius: 30000, points: [
                { lat: 35.607404, lng: 140.106521 },
                { lat: 35.721912, lng: 140.223782 },
                { lat: 35.429857, lng: 139.954684 },
                { lat: 35.123164, lng: 140.106290 }
            ]
        },

        {
            name: "東京都", radius: 25000, points: [
                { lat: 35.681236, lng: 139.767125 },
                { lat: 35.689487, lng: 139.691706 },
                { lat: 35.655646, lng: 139.337894 },
                { lat: 35.728926, lng: 139.710380 }
            ]
        },

        {
            name: "神奈川県", radius: 25000, points: [
                { lat: 35.443708, lng: 139.638026 },
                { lat: 35.319225, lng: 139.546687 },
                { lat: 35.271660, lng: 139.670043 },
                { lat: 35.530826, lng: 139.703052 }
            ]
        },

        {
            name: "新潟県", radius: 35000, points: [
                { lat: 37.902552, lng: 139.023095 },
                { lat: 37.446265, lng: 138.851277 },
                { lat: 37.147826, lng: 138.236090 }
            ]
        },

        {
            name: "富山県", radius: 25000, points: [
                { lat: 36.695291, lng: 137.211338 },
                { lat: 36.754096, lng: 137.025728 },
                { lat: 36.642431, lng: 137.186909 }
            ]
        },

        {
            name: "石川県", radius: 30000, points: [
                { lat: 36.561325, lng: 136.656205 },
                { lat: 37.043109, lng: 136.967608 },
                { lat: 36.408351, lng: 136.445572 }
            ]
        },

        {
            name: "福井県", radius: 25000, points: [
                { lat: 36.064067, lng: 136.219493 },
                { lat: 35.645245, lng: 136.055441 },
                { lat: 35.839617, lng: 136.194751 }
            ]
        },

        {
            name: "山梨県", radius: 25000, points: [
                { lat: 35.662280, lng: 138.568201 },
                { lat: 35.487433, lng: 138.807612 },
                { lat: 35.593797, lng: 138.942803 }
            ]
        },

        {
            name: "長野県", radius: 35000, points: [
                { lat: 36.648550, lng: 138.194244 },
                { lat: 36.238038, lng: 137.972034 },
                { lat: 35.514923, lng: 137.821916 },
                { lat: 36.401912, lng: 138.249069 }
            ]
        },

        {
            name: "岐阜県", radius: 35000, points: [
                { lat: 35.423298, lng: 136.760654 },
                { lat: 36.146124, lng: 137.252172 },
                { lat: 35.359390, lng: 137.061379 }
            ]
        },

        {
            name: "静岡県", radius: 35000, points: [
                { lat: 34.975562, lng: 138.382759 },
                { lat: 34.710835, lng: 137.726126 },
                { lat: 35.095632, lng: 138.863543 },
                { lat: 34.679533, lng: 138.945316 }
            ]
        },

        {
            name: "愛知県", radius: 30000, points: [
                { lat: 35.170915, lng: 136.881537 },
                { lat: 34.769199, lng: 137.391466 },
                { lat: 35.004531, lng: 137.034054 },
                { lat: 35.304019, lng: 136.802499 }
            ]
        },

        {
            name: "三重県", radius: 30000, points: [
                { lat: 34.718596, lng: 136.505698 },
                { lat: 34.487514, lng: 136.709335 },
                { lat: 34.070270, lng: 136.191030 }
            ]
        },

        {
            name: "滋賀県", radius: 25000, points: [
                { lat: 35.004531, lng: 135.868590 },
                { lat: 35.275170, lng: 136.251630 },
                { lat: 35.018250, lng: 136.024780 }
            ]
        },

        {
            name: "京都府", radius: 25000, points: [
                { lat: 35.011636, lng: 135.768029 },
                { lat: 35.296700, lng: 135.126562 },
                { lat: 34.884461, lng: 135.799854 }
            ]
        },

        {
            name: "大阪府", radius: 25000, points: [
                { lat: 34.693738, lng: 135.502165 },
                { lat: 34.573254, lng: 135.484801 },
                { lat: 34.816410, lng: 135.568289 }
            ]
        },

        {
            name: "兵庫県", radius: 35000, points: [
                { lat: 34.690083, lng: 135.195511 },
                { lat: 34.815149, lng: 134.685353 },
                { lat: 35.544758, lng: 134.820170 },
                { lat: 34.342372, lng: 134.895609 }
            ]
        },

        {
            name: "奈良県", radius: 25000, points: [
                { lat: 34.685087, lng: 135.805000 },
                { lat: 34.396560, lng: 135.857679 },
                { lat: 34.487027, lng: 135.792876 }
            ]
        },

        {
            name: "和歌山県", radius: 30000, points: [
                { lat: 34.230511, lng: 135.170808 },
                { lat: 33.733913, lng: 135.381484 },
                { lat: 33.724109, lng: 135.992546 }
            ]
        },

        {
            name: "鳥取県", radius: 25000, points: [
                { lat: 35.501133, lng: 134.235091 },
                { lat: 35.428071, lng: 133.330944 },
                { lat: 35.495512, lng: 133.692929 }
            ]
        },

        {
            name: "島根県", radius: 30000, points: [
                { lat: 35.472295, lng: 133.050499 },
                { lat: 35.367008, lng: 132.754091 },
                { lat: 34.899302, lng: 132.079783 }
            ]
        },

        {
            name: "岡山県", radius: 30000, points: [
                { lat: 34.655146, lng: 133.919502 },
                { lat: 34.585013, lng: 133.771970 },
                { lat: 35.069115, lng: 134.004542 }
            ]
        },

        {
            name: "広島県", radius: 30000, points: [
                { lat: 34.385203, lng: 132.455293 },
                { lat: 34.485899, lng: 133.362313 },
                { lat: 34.408875, lng: 132.977971 }
            ]
        },

        {
            name: "山口県", radius: 30000, points: [
                { lat: 34.178496, lng: 131.473727 },
                { lat: 33.957778, lng: 130.941459 },
                { lat: 34.408116, lng: 131.399084 }
            ]
        },

        {
            name: "徳島県", radius: 25000, points: [
                { lat: 34.070270, lng: 134.554844 },
                { lat: 33.919179, lng: 134.659531 },
                { lat: 34.172658, lng: 134.608884 }
            ]
        },

        {
            name: "香川県", radius: 25000, points: [
                { lat: 34.342787, lng: 134.046574 },
                { lat: 34.289001, lng: 133.797705 },
                { lat: 34.214061, lng: 134.015219 }
            ]
        },

        {
            name: "愛媛県", radius: 30000, points: [
                { lat: 33.839157, lng: 132.765575 },
                { lat: 33.223340, lng: 132.560557 },
                { lat: 34.066107, lng: 133.000269 }
            ]
        },

        {
            name: "高知県", radius: 30000, points: [
                { lat: 33.559706, lng: 133.531079 },
                { lat: 32.782999, lng: 132.957350 },
                { lat: 33.249470, lng: 133.286650 }
            ]
        },

        {
            name: "福岡県", radius: 30000, points: [
                { lat: 33.590355, lng: 130.401716 },
                { lat: 33.883152, lng: 130.875124 },
                { lat: 33.319287, lng: 130.508373 }
            ]
        },

        {
            name: "佐賀県", radius: 25000, points: [
                { lat: 33.263482, lng: 130.300858 },
                { lat: 33.446115, lng: 129.968194 },
                { lat: 33.190719, lng: 130.020781 }
            ]
        },

        {
            name: "長崎県", radius: 30000, points: [
                { lat: 32.750286, lng: 129.877667 },
                { lat: 33.179915, lng: 129.715110 },
                { lat: 34.202662, lng: 129.287087 }
            ]
        },

        {
            name: "熊本県", radius: 30000, points: [
                { lat: 32.803100, lng: 130.707891 },
                { lat: 32.508568, lng: 130.601745 },
                { lat: 32.947636, lng: 131.121041 }
            ]
        },

        {
            name: "大分県", radius: 30000, points: [
                { lat: 33.238172, lng: 131.612619 },
                { lat: 33.279557, lng: 131.500966 },
                { lat: 33.321333, lng: 130.940965 }
            ]
        },

        {
            name: "宮崎県", radius: 30000, points: [
                { lat: 31.907728, lng: 131.420235 },
                { lat: 31.730219, lng: 131.061621 },
                { lat: 32.582316, lng: 131.665922 }
            ]
        },

        {
            name: "鹿児島県", radius: 35000, points: [
                { lat: 31.596554, lng: 130.557116 },
                { lat: 31.378254, lng: 130.852032 },
                { lat: 32.014160, lng: 130.192860 },
                { lat: 30.732413, lng: 130.996835 }
            ]
        },

        {
            name: "沖縄県", radius: 25000, points: [
                { lat: 26.212401, lng: 127.680932 },
                { lat: 26.334426, lng: 127.805583 },
                { lat: 26.591547, lng: 127.977316 },
                { lat: 24.340661, lng: 124.155580 }
            ]
        }
    ];

  let svService;
  let panorama;
  let guessMap;
  let resultMap;
  let guessMarker = null;
  let answerMarker = null;
  let guessResultMarker = null;
  let resultLine = null;
  let currentAnswer = null;
  let guessLatLng = null;
  let round = 1;
  let totalScore = 0;
  let bestScore = Number(localStorage.getItem(BEST_SCORE_KEY) || 0);
  let usedPanos = new Set();
  let roundHistory = [];
  let mapsReady = false;

  const el = {
    roundText: document.getElementById("roundText"),
    scoreText: document.getElementById("scoreText"),
    bestScoreText: document.getElementById("bestScoreText"),
    startPanel: document.getElementById("startPanel"),
    startGameBtn: document.getElementById("startGameBtn"),
    guessPanel: document.getElementById("guessPanel"),
    guessStatus: document.getElementById("guessStatus"),
    submitGuessBtn: document.getElementById("submitGuessBtn"),
    nextRoundBtn: document.getElementById("nextRoundBtn"),
    newGameBtn: document.getElementById("newGameBtn"),
    playAgainBtn: document.getElementById("playAgainBtn"),
    roundResultPanel: document.getElementById("roundResultPanel"),
    finalResultPanel: document.getElementById("finalResultPanel"),
    resultTitle: document.getElementById("resultTitle"),
    roundResultEyebrow: document.getElementById("roundResultEyebrow"),
    resultText: document.getElementById("resultText"),
    distanceText: document.getElementById("distanceText"),
    roundScoreText: document.getElementById("roundScoreText"),
    totalScoreText: document.getElementById("totalScoreText"),
    gradeBadge: document.getElementById("gradeBadge"),
    finalRank: document.getElementById("finalRank"),
    finalMessage: document.getElementById("finalMessage"),
    finalScoreText: document.getElementById("finalScoreText"),
    finalBestText: document.getElementById("finalBestText"),
    finalTitle: document.getElementById("finalTitle"),
    roundHistory: document.getElementById("roundHistory"),
    loading: document.getElementById("loading")
  };

  window.initSoloStreetGuess = initSoloStreetGuess;
  updateHud();
  loadGoogleMapsScript();

  function loadGoogleMapsScript() {
    if (!window.GOOGLE_MAPS_API_KEY) {
      showFatalError("config.js に window.GOOGLE_MAPS_API_KEY が設定されていません。");
      return;
    }
    const script = document.createElement("script");
    script.src = "https://maps.googleapis.com/maps/api/js?key=" + encodeURIComponent(window.GOOGLE_MAPS_API_KEY) + "&callback=initSoloStreetGuess&v=weekly&loading=async";
    script.async = true;
    script.defer = true;
    script.onerror = () => showFatalError("Google Maps JavaScript API の読み込みに失敗しました。APIキーや有効化設定を確認してください。");
    document.head.appendChild(script);
  }

  function initSoloStreetGuess() {
    mapsReady = true;
    svService = new google.maps.StreetViewService();

    panorama = new google.maps.StreetViewPanorama(document.getElementById("pano"), {
      addressControl: false,
      fullscreenControl: false,
      showRoadLabels: false,
      motionTracking: false,
      motionTrackingControl: false,
      panControl: true,
      zoomControl: true,
      linksControl: true,
      visible: true
    });

    guessMap = new google.maps.Map(document.getElementById("guessMap"), {
      center: { lat: 36.2048, lng: 138.2529 },
      zoom: 5,
      minZoom: 4,
      streetViewControl: false,
      mapTypeControl: false,
      fullscreenControl: false,
      gestureHandling: "greedy",
      restriction: {
        latLngBounds: { north: 46.0, south: 24.0, west: 122.0, east: 146.5 },
        strictBounds: false
      }
    });

    guessMap.addListener("click", (event) => setGuess(event.latLng));
    el.submitGuessBtn.addEventListener("click", submitGuess);
    el.nextRoundBtn.addEventListener("click", nextRound);
    el.newGameBtn.addEventListener("click", showStartScreen);
    el.startGameBtn.addEventListener("click", startNewGame);
    el.playAgainBtn.addEventListener("click", startNewGame);
  }

  function showStartScreen() {
    el.startPanel.classList.remove("hidden");
    el.guessPanel.classList.add("hidden");
    el.roundResultPanel.classList.add("hidden");
    el.finalResultPanel.classList.add("hidden");
  }

  function startNewGame() {
    if (!mapsReady) return;
    round = 1;
    totalScore = 0;
    usedPanos = new Set();
    roundHistory = [];
    el.startPanel.classList.add("hidden");
    el.roundResultPanel.classList.add("hidden");
    el.finalResultPanel.classList.add("hidden");
    el.guessPanel.classList.remove("hidden");
    updateHud();
    loadRound();
  }

  async function loadRound() {
    setLoading(true);
    clearGuess();
    currentAnswer = null;

    try {
      const panoData = await findRandomPanorama();
      currentAnswer = {
        latLng: panoData.location.latLng,
        pano: panoData.location.pano,
        description: panoData.location.description || "日本国内の地点"
      };
      panorama.setPano(currentAnswer.pano);
      panorama.setPov({ heading: Math.floor(Math.random() * 360), pitch: 0 });
      panorama.setZoom(0);
      panorama.setVisible(true);
      updateHud();
    } catch (error) {
      console.error(error);
      showFatalError("Street View の取得に失敗しました。候補地点やAPI設定を確認してください。");
    } finally {
      setLoading(false);
    }
  }

    function findRandomPanorama() {
        return new Promise((resolve, reject) => {
            let attempts = 0;
            const maxAttempts = 80;

            const tryNext = () => {
                attempts++;

                // まず都道府県を均等確率で選ぶ
                const prefecture =
                    PREFECTURE_AREAS[Math.floor(Math.random() * PREFECTURE_AREAS.length)];

                // その都道府県内の候補地点をランダムに選ぶ
                const base =
                    prefecture.points[Math.floor(Math.random() * prefecture.points.length)];

                // 候補地点の周辺にランダム座標を作る
                const randomPoint = randomPointNear(base, prefecture.radius);

                const request = {
                    location: randomPoint,
                    radius: Math.max(prefecture.radius, SEARCH_RADIUS_METERS),
                    preference: google.maps.StreetViewPreference.NEAREST
                };

                svService.getPanorama(request, (data, status) => {
                    if (
                        status === google.maps.StreetViewStatus.OK &&
                        data &&
                        data.location &&
                        data.location.pano &&
                        !usedPanos.has(data.location.pano)
                    ) {
                        usedPanos.add(data.location.pano);

                        // デバッグ用。出題された都道府県を確認したい場合にConsoleへ出る
                        console.log("出題都道府県:", prefecture.name);

                        resolve(data);
                        return;
                    }

                    if (attempts >= maxAttempts) {
                        reject(new Error("No Street View panorama found."));
                    } else {
                        tryNext();
                    }
                });
            };

            tryNext();
        });
    }
  function randomPointNear(center, radiusMeters) {
    const earthRadius = 6378137;
    const distance = Math.sqrt(Math.random()) * radiusMeters;
    const bearing = Math.random() * Math.PI * 2;
    const lat1 = toRad(center.lat);
    const lng1 = toRad(center.lng);
    const angularDistance = distance / earthRadius;
    const lat2 = Math.asin(Math.sin(lat1) * Math.cos(angularDistance) + Math.cos(lat1) * Math.sin(angularDistance) * Math.cos(bearing));
    const lng2 = lng1 + Math.atan2(Math.sin(bearing) * Math.sin(angularDistance) * Math.cos(lat1), Math.cos(angularDistance) - Math.sin(lat1) * Math.sin(lat2));
    return { lat: toDeg(lat2), lng: toDeg(lng2) };
  }

  function setGuess(latLng) {
    guessLatLng = latLng;
    if (!guessMarker) guessMarker = new google.maps.Marker({ map: guessMap, position: latLng });
    else guessMarker.setPosition(latLng);
    el.guessStatus.textContent = latLng.lat().toFixed(3) + ", " + latLng.lng().toFixed(3);
    el.submitGuessBtn.disabled = false;
  }

  function clearGuess() {
    guessLatLng = null;
    el.submitGuessBtn.disabled = true;
    el.guessStatus.textContent = "未選択";
    if (guessMarker) guessMarker.setMap(null);
    guessMarker = null;
  }

    function submitGuess() {
        if (!guessLatLng || !currentAnswer) return;

        const distanceKm = haversineKm(
            guessLatLng.lat(),
            guessLatLng.lng(),
            currentAnswer.latLng.lat(),
            currentAnswer.latLng.lng()
        );

        const roundScore = distanceToScore(distanceKm);

        totalScore += roundScore;

        roundHistory.push({
            round: round,
            distanceKm: distanceKm,
            score: roundScore,
            grade: scoreToGrade(roundScore)
        });

        updateHud();
        showRoundResult(distanceKm, roundScore);
    }

  function showRoundResult(distanceKm, roundScore) {
    const grade = scoreToGrade(roundScore);
    el.roundResultPanel.classList.remove("hidden");
    el.roundResultEyebrow.textContent = "Round " + round + " Result";
    el.resultTitle.textContent = getRoundMessage(roundScore);
    el.gradeBadge.textContent = grade;
    el.resultText.textContent = "正解地点と予想地点の距離に応じてスコアが計算されました。近いほど高得点です。";
    el.distanceText.textContent = distanceKm.toFixed(1) + " km";
    el.roundScoreText.textContent = roundScore.toLocaleString();
    el.totalScoreText.textContent = totalScore.toLocaleString();
    el.nextRoundBtn.textContent = round >= TOTAL_ROUNDS ? "結果発表へ" : "次のラウンド";

    if (!resultMap) {
      resultMap = new google.maps.Map(document.getElementById("resultMap"), {
        center: currentAnswer.latLng,
        zoom: 5,
        streetViewControl: false,
        mapTypeControl: false
      });
    }
    if (answerMarker) answerMarker.setMap(null);
    if (guessResultMarker) guessResultMarker.setMap(null);
    if (resultLine) resultLine.setMap(null);

    answerMarker = new google.maps.Marker({ map: resultMap, position: currentAnswer.latLng, label: "A", title: "正解地点" });
    guessResultMarker = new google.maps.Marker({ map: resultMap, position: guessLatLng, label: "G", title: "予想地点" });
    resultLine = new google.maps.Polyline({ map: resultMap, path: [guessLatLng, currentAnswer.latLng], strokeColor: "#ef4444", strokeOpacity: 0.9, strokeWeight: 3 });

    const bounds = new google.maps.LatLngBounds();
    bounds.extend(guessLatLng);
    bounds.extend(currentAnswer.latLng);
    resultMap.fitBounds(bounds, 80);
  }

  function nextRound() {
    if (round >= TOTAL_ROUNDS) {
      showFinalResult();
      return;
    }
    round++;
    el.roundResultPanel.classList.add("hidden");
    loadRound();
  }

    function showFinalResult() {
        el.roundResultPanel.classList.add("hidden");
        el.guessPanel.classList.add("hidden");
        el.finalResultPanel.classList.remove("hidden");

        if (totalScore > bestScore) {
            bestScore = totalScore;
            localStorage.setItem(BEST_SCORE_KEY, String(bestScore));
        }

        const finalRank = totalToRank(totalScore);

        console.log("Final totalScore:", totalScore);
        console.log("Final rank:", finalRank);

        if (el.finalRank) {
            el.finalRank.textContent = finalRank;
        }

        if (el.finalTitle) {
            el.finalTitle.textContent = "結果発表";
        }

        if (el.finalMessage) {
            el.finalMessage.textContent = getFinalMessage(totalScore);
        }

        if (el.finalScoreText) {
            el.finalScoreText.textContent = totalScore.toLocaleString();
        } else {
            console.error("finalScoreText が見つかりません。index.html の id='finalScoreText' を確認してください。");
        }

        if (el.finalBestText) {
            el.finalBestText.textContent = "Best " + bestScore.toLocaleString();
        }

        if (el.roundHistory) {
            el.roundHistory.innerHTML = roundHistory.map((item) => {
                return `
        <div class="history-item">
          <strong>Round ${item.round}</strong>
          <span>${item.distanceKm.toFixed(1)} km</span>
          <strong>${item.score.toLocaleString()} 点 / ${item.grade}</strong>
        </div>
      `;
            }).join("");
        }

        updateHud();
    }
  function distanceToScore(distanceKm) {
    return Math.max(0, Math.round(MAX_SCORE_PER_ROUND * Math.exp(-distanceKm / 450)));
  }

  function scoreToGrade(score) {
    if (score >= 4700) return "S";
    if (score >= 3800) return "A";
    if (score >= 2600) return "B";
    if (score >= 1400) return "C";
    return "D";
  }

  function totalToRank(score) {
    if (score >= 22000) return "S";
    if (score >= 18000) return "A";
    if (score >= 13000) return "B";
    if (score >= 8000) return "C";
    return "D";
  }

  function getRoundMessage(score) {
    if (score >= 4700) return "ほぼ正解！";
    if (score >= 3800) return "かなり近い！";
    if (score >= 2600) return "いい読みです";
    if (score >= 1400) return "まだ狙えます";
    return "次で取り返そう";
  }

  function getFinalMessage(score) {
    if (score >= 22000) return "日本マップをかなり理解できています。ほぼプロ級の読みです。";
    if (score >= 18000) return "かなり高得点です。地域の雰囲気をよく見分けられています。";
    if (score >= 13000) return "安定したスコアです。道路標識や景色を見るとさらに伸びます。";
    if (score >= 8000) return "まずまずの結果です。次は地形や建物の雰囲気にも注目してみましょう。";
    return "まだ伸びしろがあります。次は看板、道路、植生をよく見てみましょう。";
  }

  function updateHud() {
    el.roundText.textContent = "Round " + round + " / " + TOTAL_ROUNDS;
    el.scoreText.textContent = "Score " + totalScore.toLocaleString();
    el.bestScoreText.textContent = "Best " + bestScore.toLocaleString();
  }

  function setLoading(isLoading) {
    if (!el.loading) return;
    el.loading.classList.toggle("hidden", !isLoading);
  }

  function showFatalError(message) {
    if (!el.loading) return;
    el.loading.innerHTML = '<div class="error"><h1>エラー</h1><p>' + escapeHtml(message) + '</p></div>';
    el.loading.classList.remove("hidden");
  }

  function haversineKm(lat1, lng1, lat2, lng2) {
    const r = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
    return r * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function toRad(deg) { return deg * Math.PI / 180; }
  function toDeg(rad) { return rad * 180 / Math.PI; }
  function escapeHtml(text) {
    return String(text).replace(/[&<>'"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char]));
  }
})();
