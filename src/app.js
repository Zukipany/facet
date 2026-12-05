// Source code is private. This file shows only its types and signatures.

function rebuildGrid() { /* private */ }

async function gunzip(buf) { /* private */ }

async function fetchJSON(path) { /* private */ }

async function getBin(path) { /* private */ }

async function loadSolar(path='data/solar.txt') { /* private */ }

function interp(t,a) { /* private */ }

function unitProfile(t,a,s) { /* private */ }

function peakHour(t,a) { /* private */ }

function utmToLL(E,N) { /* private */ }

function mgrs(E,N,lat) { /* private */ }

function sunPos(doy,hourLocal) { /* private */ }

function sunDir(el,az) { /* private */ }

function sunDay(doy) { /* private */ }

function moveMarker(lat=O.lat,lon=O.lon) { /* private */ }

function skyColors(el) { /* private */ }

function loadTex(src) { /* private */ }

async function addGround() { /* private */ }

function drawFacade(dark) { /* private */ }

function applyTheme() { /* private */ }

function newell(p) { /* private */ }

function basis(n) { /* private */ }

function tri(pts,holes,pos,nor,uvA,fa,uvB,fb) { /* private */ }

function wallArrays(B,pos,nor,uv,col,holes) { /* private */ }

function geo(pos,nor) { /* private */ }

function prep(d,idx,demoKey) { /* private */ }

function heatCol(s) { /* private */ }

function buildChunk(ci,cj,list) { /* private */ }

async function buildAll(list,progress) { /* private */ }

function hideInChunk(B,hide) { /* private */ }

function buildTrees(list) { /* private */ }

// Areas over 2 km load without trees (the height data is about 45 MB per km²); the engine finds them in a 400 m box around each opened building.
function treesNear(B) { /* private */ }

function nearTrees(B,rad=90) { /* private */ }

function treeHit(o,d,list,maxT=300) { /* private */ }

function proxy(B) { /* private */ }

function nearBuildings(B,rad) { /* private */ }

function loadTile(ci,cj) { /* private */ }

function evictTile(k) { /* private */ }

function tileStat() { /* private */ }

function streamTiles(now) { /* private */ }

function pip(x,y,poly) { /* private */ }

function segDist(px,py,[ax,ay],[bx,by]) { /* private */ }

function rectOK(x,y,w,h,poly,holes,m) { /* private */ }

// Grid of w × h rectangles inside a polygon. Without a shift it tries 12 grid positions and keeps the one that fits most;
// with a shift [dx,dy] (metres from the lower left edge distance) the grid is exactly there, as an installer would set it out.
function fit2D(poly,holes,w,h,m,gx,gy,shift) { /* private */ }

// One roof face → panel positions. fp holds the hand-set layout of this face: turn (°), shift across / up the roof (m),
// gaps between panels and rows (m), edge distance (m), orientation, and on flat roofs the rack tilt and direction.
function fitFace(f,flatMode,P,orient,fp={},xh=[]) { /* private */ }

function faceParams(B) { /* private */ }

// highest roof point under a rack's footprint, so no corner of the rack sinks into a sloping flat roof
function rackLift(yAt,x,z,pw,pd,Fr,t) { /* private */ }

// self-check: every panel corner must sit above its roof; returns the panels that would cut into it
function panelCheck(B) { /* private */ }

function arraysOf(B,flatMode,P=S.panel,orient=S.orient) { /* private */ }

function layoutOf(B) { /* private */ }

function preset(B,kind) { /* private */ }

function setPanel(P,orient) { /* private */ }

function loadProfile() { /* private */ }

function activeArrays(B) { /* private */ }

function shadeF(B,a,n) { /* private */ }

function prodSeries(B,s,counts,PN=S.panel) { /* private */ }

function simulate(P,L,kwp,battKwh,keep) { /* private */ }

// EEG feed-in pay: each slice of the system's size is paid at its own rate (as the law does); above 100 kWp the power must be sold through a direct marketer
function tariff(kwp,mode=S.mode) { /* private */ }

function withMode(mode,fn) { /* private */ }

function money(sim,kwp,batt,s,PN=S.panel) { /* private */ }

function compute() { /* private */ }

function renderCalc() { /* private */ }

function renderFaces(B) { /* private */ }

function goodSum(B,P) { /* private */ }

function renderPanelSel() { /* private */ }

function renderPanelTable(B) { /* private */ }

function renderCmp(B) { /* private */ }

function renderPresets() { /* private */ }

function niceStep(x) { /* private */ }

function chartMonth(r) { /* private */ }

function chartDay(r) { /* private */ }

function chartBatt(r) { /* private */ }

function chartMoney(r) { /* private */ }

function renderEarn() { /* private */ }

function renderFlows(r) { /* private */ }

function renderScen(r) { /* private */ }

function chartSun(B) { /* private */ }

function renderAdvisor(r) { /* private */ }

function setA(k,v) { /* private */ }

function renderAssum() { /* private */ }

function showWhy(k) { /* private */ }

function summaryText() { /* private */ }

function fallbackCopy(t) { /* private */ }

function setTab(t) { /* private */ }

function updateSun() { /* private */ }

function potential(B) { /* private */ }

function runScan() { /* private */ }

function paintHeat() { /* private */ }

// panels show in the solar views, and everywhere once solar is one of the trades you picked (one building with every design on it)
function roofMat(f) { /* private */ }

function solarLook() { /* private */ }

function clearScan() { /* private */ }

function renderQuote() { /* private */ }

function goodArrays(B,P) { /* private */ }

function slotsOf(arr) { /* private */ }

function takeN(arr,n) { /* private */ }

function nForKwh(B,P,arr,target) { /* private */ }

function nForBudget(P,max,batt) { /* private */ }

function battPaysFor(B,P,counts,L) { /* private */ }

function evalV(B,P,counts,batt,L) { /* private */ }

function vScore(v) { /* private */ }

function variantsFor(B) { /* private */ }

function renderOffers() { /* private */ }

function renderOffersNow() { /* private */ }

function applyVariant(v,quiet) { /* private */ }

function offerText(list) { /* private */ }

function copyText(t,msg) { /* private */ }

function setUse(v,touched) { /* private */ }

function syncNeeds() { /* private */ }

function polyArea(p) { /* private */ }

function envelope(B) { /* private */ }

function heatingClimate() { /* private */ }

function heatModel(B,on) { /* private */ }

function measureCost(k,E,m) { /* private */ }

function subsidy(k,cost,E) { /* private */ }

function roofEdges(B) { /* private */ }

function edgeSums(B) { /* private */ }

function drawRoofEdges() { /* private */ }

function boqRows(rows) { /* private */ }

function bindPx(box) { /* private */ }

function renderBoq(B,E) { /* private */ }

function renderReno() { /* private */ }

function thermalView(on) { /* private */ }

// Facades: outside wall pieces of the 3D model grouped into flat walls. Only pieces in the same plane (within 1.5°, 15 cm) and next to each other
// are joined, so a slightly bent wall becomes two facades and no window ends up across the bend. Heights are measured from this facade's own ground.
function facadesOf(B) { /* private */ }

function insideFacade(g,x,y) { /* private */ }

function suggestOpenings(B,g) { /* private */ }

function facData(B,g) { /* private */ }

function facState(B,g) { /* private */ }

function openingsFor(B,g) { /* private */ }

function openingsSummary(B) { /* private */ }

async function loadFac(B) { /* private */ }

function saveFac(B) { /* private */ }

// Loggias of the selected building cut a real opening into their wall piece (where the 3D model's wall fully contains them)
function loggHoles(B) { /* private */ }

function rebuildSelWalls() { /* private */ }

// All windows, doors and balconies of the selected building as one instanced mesh per material: a handful of draw calls even for large blocks.
function buildOpenings() { /* private */ }

function renderFacadeList(B) { /* private */ }

// ---------- editor ----------
function openFacEditor(B,g) { /* private */ }

function feCommit() { /* private */ }

function feAdd(t) { /* private */ }

function balcQ(o,list) { /* private */ }

function balcQText(o) { /* private */ }

// ---- editor state, history, selection ----
function feFloorH() { /* private */ }

// ---- editor state, history, selection ----
function feHist() { /* private */ }

function feMut(fn) { /* private */ }

function feUndo(redo) { /* private */ }

function feSelect(ix) { /* private */ }

function feSpacing(L) { /* private */ }

function feCopy() { /* private */ }

function fePaste() { /* private */ }

function feDelete() { /* private */ }

function feRepeat() { /* private */ }

function feAlign(how) { /* private */ }

function feMirror() { /* private */ }

// ---- drawing: grid and rulers in metres, items, distance lines to neighbours in cm, snap guides, selection box ----
function feDims(o,g) { /* private */ }

function renderFE() { /* private */ }

function feProps() { /* private */ }

function feTotals() { /* private */ }

function feTable() { /* private */ }

// ---------- photo straightening: four corners -> wall rectangle (homography) ----------
function loadPhotoFile(f) { /* private */ }

function startPins() { /* private */ }

function drawQuad() { /* private */ }

function loupe(i,show) { /* private */ }

function drawPins() { /* private */ }

function solveH(src,dst) { /* private */ }

// the four pins land on the wall rectangle; fine-tuning moves those target corners (rotate, lean, side lean, height) before the photo is warped
function tunedRect(OW,OH,t) { /* private */ }

// the four pins land on the wall rectangle; fine-tuning moves those target corners (rotate, lean, side lean, height) before the photo is warped
function rectify() { /* private */ }

function edgeMaps(id,W,H) { /* private */ }

function edgesFromPhoto() { /* private */ }

function syncTune() { /* private */ }

// snap each opening's four edges to the strongest straight edge in the photo nearby (within 15 cm)
function snapOpening(o) { /* private */ }

// street photos: open the street right in front of this facade, looking at it; where the owner has set it up, the engine fetches the nearest photo
function facadeView(g) { /* private */ }

// street photos: open the street right in front of this facade, looking at it; where the owner has set it up, the engine fetches the nearest photo
function feTools() { /* private */ }

// copy a measured layout from a neighbour with the same facade (terraces and blocks built together usually match)
async function measuredIds() { /* private */ }

// copy a measured layout from a neighbour with the same facade (terraces and blocks built together usually match)
async function findNeighbourLayout(B,g) { /* private */ }

async function feNeighbour() { /* private */ }

function sunSamples() { /* private */ }

async function roofSunMap(B,progress) { /* private */ }

function panelFrac(B,pos) { /* private */ }

function applySunMap(B) { /* private */ }

function sunCol(frac) { /* private */ }

function setShadowBox(h) { /* private */ }

function drawShadeLines(hits) { /* private */ }

function recolorFieldNow(dir,el) { /* private */ }

function plShadeInfo(sh,tot,el,flags,hits) { /* private */ }

function buildSunField() { /* private */ }

function updateSunViz() { /* private */ }

function plSunText(el,az) { /* private */ }

async function openPlanner(refresh) { /* private */ }

function battSpot(B) { /* private */ }

function drawBattery() { /* private */ }

function placeBattTag(w,h) { /* private */ }

function renderBattModels() { /* private */ }

function closePlanner() { /* private */ }

function plCompute(rec) { /* private */ }

function plAfterCalc() { /* private */ }

function drawPlList() { /* private */ }

function plPlace() { /* private */ }

function plLive(sh,tot,el,flags,hits) { /* private */ }

function chartPlDay(r,d0,hNow) { /* private */ }

function saveCat() { /* private */ }

function applyCatalog() { /* private */ }

// A battery as it is built: modules of a product stacked into towers, with the controller base, its size, volume, weight and the free space it needs.
// Products come from the company's catalog; without one a typical stackable LFP battery (2.5 kWh modules) or 30 kWh cabinets for large systems.
function battOpts() { /* private */ }

// Products come from the company's catalog; without one a typical stackable LFP battery (2.5 kWh modules) or 30 kWh cabinets for large systems.
function battPick(kwh,id=S.battModel) { /* private */ }

function catBattFor(kwh) { /* private */ }

function battText(b) { /* private */ }

function renderCatalog() { /* private */ }

// potential customers: a quick estimate per building and trade
function quickShell(B) { /* private */ }

// ---------- houses or apartment buildings: one owner decides quickly; an owners' association (WEG) or a landlord takes months ----------
function nbIndex() { /* private */ }

// ---------- houses or apartment buildings: one owner decides quickly; an owners' association (WEG) or a landlord takes months ----------
function attachedHomes(B) { /* private */ }

function homeKind(B) { /* private */ }

function leadOf(B,t) { /* private */ }

function renderLeads() { /* private */ }

// Solar panels show in the photo as dark, slightly blue, even areas that cover part of a roof. Each roof face is read pixel by pixel:
// dark and not reddish counts as panel-like; a face that is dark all over is more likely a dark roof than panels, unless it is clearly blue.
function tileData(ci,cj) { /* private */ }

function pvFromTile(B,T) { /* private */ }

async function pvDetect(B) { /* private */ }

function saveClients() { /* private */ }

function isClient(B) { /* private */ }

// the photo check is a hint only (shadows on flat roofs can look the same); you or Google's detected panels confirm it
function hasPv(B) { /* private */ }

// the photo check is a hint only (shadows on flat roofs can look the same); you or Google's detected panels confirm it
function leadState(B) { /* private */ }

function renderObjTags(B) { /* private */ }

function renderClients() { /* private */ }

function objSave(B) { /* private */ }

function objFace(B,o) { /* private */ }

function surfY(B,o,x,z) { /* private */ }

// footprint of a roof item on its face, widened by the panel margin, as 3D points (used as holes when fitting panels)
function objHoles(B,f) { /* private */ }

// footprint of a roof item on its face, widened by the panel margin, as 3D points (used as holes when fitting panels)
function userTrees(B) { /* private */ }

function drawObjects() { /* private */ }

// solid objects as shade casters for the panel rays
function objShadeMeshes(B) { /* private */ }

// solid objects as shade casters for the panel rays
function shadeMeshes(B) { /* private */ }

// solid objects as shade casters for the panel rays
function objPick(e) { /* private */ }

function objSurface(B) { /* private */ }

function objAdd(t,hit) { /* private */ }

function objChanged(B) { /* private */ }

function renderObjTools() { /* private */ }

function placeMode(t) { /* private */ }

function placeGhost(e) { /* private */ }

// pointer: place, select, drag objects; click a detected tree to take it over as an editable one
function objPointerDown(e) { /* private */ }

function objPointerMove(e) { /* private */ }

function objPointerUp() { /* private */ }

function openObjSection() { /* private */ }

function treeTake(B,t,remove) { /* private */ }

function objClick(e) { /* private */ }

function landFace() { /* private */ }

function landPanel() { /* private */ }

function landFit() { /* private */ }

function landMoney(r) { /* private */ }

function drawLand() { /* private */ }

function landGround(e) { /* private */ }

function landClick(e) { /* private */ }

function landFinish() { /* private */ }

function renderLand() { /* private */ }

async function gAuto(B) { /* private */ }

function gApply(B,d) { /* private */ }

function gFaceAt(B,x,z) { /* private */ }

function gRoofY(f,x,z) { /* private */ }

function drawGoogle() { /* private */ }

function renderGoogle() { /* private */ }

function profOn(tr) { /* private */ }

function secTitle(sec) { /* private */ }

// Renovation: the building first, then one designer per trade, then the quantities and the money
function applyProfile() { /* private */ }

function renderProfCard() { /* private */ }

function saveProf(patch) { /* private */ }

function wxNorm(d,date) { /* private */ }

async function wxGet(date) { /* private */ }

function wxHour(w,h) { /* private */ }

function dsShade(B) { /* private */ }

function dsModel(B,w) { /* private */ }

async function renderDay() { /* private */ }

function dsNow() { /* private */ }

function dsKc() { /* private */ }

function setDate(ds) { /* private */ }

function roofPaint(type,col,N=256) { /* private */ }

function coverMat(key,colIdx,flat) { /* private */ }

function coverFor(f) { /* private */ }

function roofFit(B,key) { /* private */ }

function renderRoofDesigner() { /* private */ }

function afterCover() { /* private */ }

// ---------- painting helpers ----------
function hexShade(hex,k) { /* private */ }

// ---------- painting helpers ----------
function facadePaint(fin,col,N=256) { /* private */ }

function facadeMat() { /* private */ }

function wallLook() { /* private */ }

function windowLook() { /* private */ }

// a gallery of cards, used by every designer
function gallery(items,sel,attr,fn) { /* private */ }

// a gallery of cards, used by every designer
function chips(cols,sel,attr) { /* private */ }

// ---------- facade ----------
function facadeU(B) { /* private */ }

// ---------- facade ----------
function renderFacadeDesigner() { /* private */ }

// ---------- windows ----------
function winUw() { /* private */ }

// ---------- windows ----------
function renderWindowDesigner() { /* private */ }

// ---------- heat pump ----------
function hpSize(B) { /* private */ }

// ---------- heat pump ----------
function hpSpot(B) { /* private */ }

function hpNoise(kw) { /* private */ }

function nearestNeighbour(B,p) { /* private */ }

function drawHeatPump() { /* private */ }

function renderHpDesigner() { /* private */ }

// ---------- battery ----------
function renderBattDesigner() { /* private */ }

function designersRefresh() { /* private */ }

// Companies add their own products with a photo of their real material; the photo becomes the 3D texture at its true pattern size.
function mergeMats() { /* private */ }

// a photo (or a painted sample) as a repeating texture: roof UVs are 2 m per unit, wall UVs one window bay (about 2.7 × 3 m)
function photoTex(src,rx,ry) { /* private */ }

// a photo (or a painted sample) as a repeating texture: roof UVs are 2 m per unit, wall UVs one window bay (about 2.7 × 3 m)
function colourOf(list,idx,custom) { /* private */ }

// colour chips plus a picker for any colour
function chipsAny(cols,sel,attr,custom) { /* private */ }

// samples to try the idea: painted stand-ins for a firm's own photos
function loadSamples() { /* private */ }

function shrinkImage(file,cb) { /* private */ }

function applySubtabs() { /* private */ }

async function loadVers(B) { /* private */ }

function saveVers(B) { /* private */ }

function verSnap(B,name) { /* private */ }

function verApply(B,v) { /* private */ }

async function renderVers() { /* private */ }

function wzOpen() { /* private */ }

function wzClose() { /* private */ }

function wzPick() { /* private */ }

function wzApplyInputs() { /* private */ }

function wzRender() { /* private */ }

function gShow() { /* private */ }

function gOpen(c=0) { /* private */ }

function gClose() { /* private */ }

function panelTexture() { /* private */ }

function updatePanels3D() { /* private */ }

function buildGhosts() { /* private */ }

function resortArrays(B) { /* private */ }

function togglePanel(on,[a,i]) { /* private */ }

function setEdit(on) { /* private */ }

function ltFace(B) { /* private */ }

function setFP(B,fi,patch,replace) { /* private */ }

function ltScore(B,f,fp) { /* private */ }

function ltBest(B,f) { /* private */ }

function ltEdges(B,f) { /* private */ }

function ltStats(B,f) { /* private */ }

function panelPlan(B) { /* private */ }

function drawFaceOutline() { /* private */ }

function ltDone() { /* private */ }

function renderLayTools(box) { /* private */ }

function ltRefresh() { /* private */ }

function ltSync(box) { /* private */ }

function refreshOverlayTex() { /* private */ }

function setOverlay(B) { /* private */ }

function desig(B) { /* private */ }

function kindText(B) { /* private */ }

function deselect() { /* private */ }

function select(B,fly) { /* private */ }

function buildQuick() { /* private */ }

function setView(v) { /* private */ }

function flash() { /* private */ }

function sph(off) { /* private */ }

function animate(spec) { /* private */ }

function goLevel(name,dur) { /* private */ }

function tickAnim(now) { /* private */ }

function descend() { /* private */ }

function cancelAuto() { /* private */ }

function levelName() { /* private */ }

function project(v,cam,w,h) { /* private */ }

function tagFor(key,onclick) { /* private */ }

function updateHUD(now) { /* private */ }

function resize() { /* private */ }

function flyBlocked(e) { /* private */ }

function flyStep(dt) { /* private */ }

function cloudTexture(cover) { /* private */ }

function cloudState() { /* private */ }

function cloudTick(dt) { /* private */ }

// drift with the measured wind (shown about 60 times faster than real, so the movement is visible)
function frame(now) { /* private */ }

function resetSector() { /* private */ }

function subtitle() { /* private */ }

async function applySector(sec,say) { /* private */ }

function bootShow(title) { /* private */ }

function bootDone() { /* private */ }

function bootPct(p) { /* private */ }

function bootSay(t,err) { /* private */ }

async function runSectorJob(url) { /* private */ }

function localMatches(q) { /* private */ }

function resItem(title,sub,fn,disabled) { /* private */ }

function resNote(cls,t) { /* private */ }

function areaMatches(q) { /* private */ }

function showAreas(list,title) { /* private */ }

function showLocal(q) { /* private */ }

async function loadPackedArea(a,q) { /* private */ }

async function goTo(r) { /* private */ }

async function boot() { /* private */ }
