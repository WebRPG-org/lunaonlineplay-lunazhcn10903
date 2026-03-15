//=============================================================================
//  Keke_VignetteEffect - ビネットエフェクト
// バージョン: 1.1.0
//=============================================================================
// Copyright (c) 2021 ケケー
// Released under the MIT license
// http://opensource.org/licenses/mit-license.php
//=============================================================================

/*:
 * @target MZ
 * @plugindesc 画面外枠を変色させるエフェクト
 * @author ケケー
 * 
 * @help
 * 【ver.1.1.0】
 * 画面外枠を変色させるビネットエフェクト
 * + ビネットを滑らかに形状変化させるアイリスエフェクト
 *
 *
 *
 * ◉ 特徴 ◉
 * 
 * ■ビネットエフェクト
 * ◎色・幅・形など自由に設定できる
 * ◎アニメーションもさせられる
 * ◎マップでもバトルでも表示できる
 * ◎外部素材は必要ない
 *
 * ■アイリスエフェクト
 * ◎ビネットを滑らかに操作できる
 * ◎画面を図形に閉じたり広げることができる
 * ◎トランジションにもなる
 * 
 *
 *
 * ◉ 使い方 ◉
 * 
 * ■【基本1】ビネットを表示する
 * => プラグインコマンド → ビネット表示
 * ◎ビネットは同時に何個でも表示できる
 * ◎名前を設定しなくても表示できるが、
 * 設定しておいた方がアイリスエフェクトや消去の時に
 * 対象ビネットを指定しやすい
 *
 *
 *
 * ■【基本2】アイリスエフェクトを開始する
 * => プラグインコマンド → アイリスエフェクト
 * ◎ビネットを滑らかに形状変化させていくエフェクト
 * ◎あらかじめビネットを表示しておく必要がある
 * ◎ビネットを指定してアイリスエフェクトを実行する
 * 表示する際、名前を設定しておくと指定しやすい
 * ◎変化させたい項目だけ入力する。その他は空欄のままでよい
 * 内枠-半径Xを 0 にすれば、半径Xが 0 に向かって変化していく 
 * 
 *
 *
 * ■【基本3】ビネットを削除する
 * => プラグインコマンド → ビネット削除
 * ◎全て消すか、指定のビネットだけを消すか
 * 表示する際、名前を設定しておくと指定しやすい
 *
 *
 *
 * ★【補足1】開始時に適用
 * ◎プラグインコマンドの『開始時に適用』を true にすると、
 * シーン開始時に自動的にその内容が適用される
 * プラグインコマンドを置いたイベント自体を実行する必要はない
 * 実行するとプラグインコマンドが2回実行されてしまうので注意
 *
 * ◎開始時に適用するプラグインコマンドは、
 * イベントの「1ページ目」に置く必要がある
 * (マップならイベントの1ページ目、トリガーは「自動実行・並列処理以外」、
 * バトルなら敵グループのバトルイベントの1ページ目、条件は「実行しない」)
 *
 * ◎この『開始時に適用』は、
 * シーン開始直後にイベント自動実行した場合より適用が早い
 * 最初から適用状態にする場合はこのコマンドを使うとよい
 *
 *
 *
 * ◉ 利用規約 ◉
 * MITライセンスのもと、自由に使ってくれて大丈夫です
 *
 *
 *
 *
 *
 * @param 
 * @desc 
 * @type 
 * @default 
 *
 *
 *
 *
 *
 * @command ビネット表示
 * @desc ビネットを表示する
 * 
 * @arg タグ
 * @desc 何を書いてもいい欄
 *
 * @arg 名前
 * @desc ビネットの名前。アイリスエフェクトと消去に使う
 *
 * @arg 開始時に適用
 * @desc シーン開始時に自動的に実行する
 * @type boolean
 * @default false
 *
 * @arg レイヤー
 * @desc 配置するレイヤー。数字が大きいほど上に表示
 * @type select
 * @option レイヤー1
 * @option レイヤー2
 * @option レイヤー3
 * @default レイヤー1
 *
 * @arg 挿入位置
 * @desc 既存のビネットの上に表示するか、下に表示するか
 * @type select
 * @option 上
 * @option 下
 * @default 上
 *
 * @arg フェードイン時間
 * @desc 外枠出現フェードの時間。5 なら 5フレーム
 * @default 0
 *
 * @arg ウェイト
 * @desc フェードインが完了するまで待つ
 * @type boolean
 * @default false
 *
 * @arg 内枠-形状
 * @desc 内枠の形状
 * @type select
 * @option スクエア
 * @option サークル
 * @option 横アーモンド
 * @option 縦アーモンド
 * @option ダイヤ
 * @option 上下帯
 * @option 左右帯
 * @option 上帯
 * @option 下帯
 * @option 左帯
 * @option 右帯
 * @default スクエア
 *
 * @arg 内枠-半径X
 * @desc 内枠の横半径。50 なら 50ピクセル。サークルの場合はこれが円半径になる
 * @default 360
 *
 * @arg 内枠-半径Y
 * @desc 内枠の縦半径。50 なら 50ピクセル。サークルの場合は無視
 * @default 270
 *
 * @arg 内枠-丸み
 * @desc 内枠の形状に丸みを加える。5 なら 5ピクセル分 丸まる。スクエアとダイヤにのみ有効
 * @default 50
 *
 * @arg 外枠-カラー赤
 * @desc 外枠の赤色素。0〜255
 * @default 0
 *
 * @arg 外枠-カラー緑
 * @desc 外枠の緑色素。0〜255
 * @default 0
 *
 * @arg 外枠-カラー青
 * @desc 外枠の青色素。0〜255
 * @default 0
 *
 * @arg 外枠-不透明度
 * @desc外枠の不透明度。0〜255
 * @default 255
 *
 * @arg 外枠-ぼかし度
 * @desc 外枠のぼかしの強さ。0〜
 * @default 5
 *
 * @arg ずらしX
 * @desc 外枠を横にずらす。5 なら右に 5ピクセル ずらす
 * @default 0
 *
 * @arg ずらしY
 * @desc 外枠を縦にずらす。5 なら下に 5ピクセル ずらす
 * @default 0
 *
 * @arg アニメーション
 * @desc アニメーションの設定をする。ゆらめきアニメと明滅アニメ
 * @type struct<animation>
 * @default
 *
 *
 *
 *
 * @command アイリスエフェクト
 * @desc ビネットを滑らかに形状変化させるエフェクト
 *
 * @arg タグ
 * @desc 何を書いてもいい欄
 *
 * @arg 開始時に適用
 * @desc シーン開始時に自動的に実行する
 * @type boolean
 * @default false
 *
 * @arg 名前ターゲット
 * @desc 名前で対象指定する。名前は表示時に設定したもの。, で区切って複数指定できる
 *
 * @arg ターゲットID
 * @desc IDで対象指定する。IDは下に表示されてるのから順に 1〜。, で区切って複数指定できる
 *
 * @arg 変更時間
 * @desc アイリスエフェクトの所用時間。5 なら 5フレーム
 * @default 20
 *
 * @arg 更新間隔
 * @desc アニメの更新間隔。5 なら 5フレーム毎。間隔が短いほど滑らかだが重い
 * @default 3
 *
 * @arg ウェイト
 * @desc このエフェクトが完了するまで待つ
 * @type boolean
 * @default false
 *
 * @arg 内枠-形状
 * @desc 内枠の形状を変更する
 * @type select
 * @option スクエア
 * @option サークル
 * @option 横アーモンド
 * @option 縦アーモンド
 * @option ダイヤ
 * @option 上下帯
 * @option 左右帯
 * @option 上帯
 * @option 下帯
 * @option 左帯
 * @option 右帯
 *
 * @arg 内枠-半径X
 * @desc 変更目標とする内枠の横半径。50 なら 50ピクセル。サークルの場合はこれが円半径になる
 *
 * @arg 内枠-半径Y
 * @desc 変更目標とする内枠の縦半径。50 なら 50ピクセル。サークルの場合は無視
 *
 * @arg 内枠-丸み
 * @desc 変更目標とする内枠丸み。5 なら 5ピクセル分 丸まる
 *
 * @arg 外枠-カラー赤
 * @desc 変更目標とする外枠カラー赤。0〜255
 *
 * @arg 外枠-カラー緑
 * @desc 変更目標とする外枠カラー緑。0〜255。
 *
 * @arg 外枠-カラー青
 * @desc 変更目標とする外枠カラー青。0〜255
 *
 * @arg 外枠-不透明度
 * @desc 変更目標とする外枠不透明度。0〜255
 *
 * @arg 外枠-ぼかし度
 * @desc 変更目標とする外枠ぼかし度。0〜
 *
 * @arg イージング
 * @desc 動きに緩急をつける。イージング:遅→速→遅、イージングアウト:速→遅、イージングイン:遅→速
 * @type select
 * @option イージング無し
 * @option イージング
 * @option イージングアウト
 * @option イージングイン
 * @default イージング
 *
 * @arg ずらしX
 * @desc 外枠を横にずらす。5 なら右に 5ピクセル ずらす
 *
 * @arg ずらしY
 * @desc 外枠を縦にずらす。5 なら下に 5ピクセル ずらす
 *
 * @arg アニメーション
 * @desc アニメーションの変更をする。ゆらめきアニメと明滅アニメ
 * @type struct<animation>
 * @default
 *
 *
 *
 *
 * @command ビネット削除
 * @desc ビネットを削除する
 *
 * @arg タグ
 * @desc 何を書いてもいい欄
 *
 * @arg フェードアウト時間
 * @desc 消去フェードの時間。5 なら 5フレーム
 * @default 0
 *
 * @arg ウェイト
 * @desc フェードアウトが完了するまで待つ
 * @type boolean
 * @default false
 *
 * @arg すべて削除
 * @desc 全てのビネットを削除する
 * @type boolean
 * @default false
 *
 * @arg 名前で削除
 * @desc 名前でビネットを削除する。名前は表示時に設定したもの。, で区切って複数指定できる
 *
 * @arg IDで削除
 * @desc IDでビネットを削除する。IDは下に表示されてるのから順に 1〜。, で区切って複数指定できる
 */
 
 
 
 
/*~struct~animation:
 * @param ゆらめき動き
 * @desc 拡縮アニメの動き。カーブは →←、ラウンドは →←←→ という動き
 * @type select
 * @option ゆらめき無し
 * @option カーブ
 * @option ラウンド
 * @default ゆらめき無し
 *
 * @param ゆらめき時間
 * @desc 拡縮アニメの一周時間。5 なら 5フレーム で一周
 * @default 120
 *
 * @param ゆらめき幅
 * @desc 外枠拡縮アニメの動きの大きさ。0.5 なら元の大きさの 0.5倍分 拡縮
 * @default 0.1
 *
 * @param 明滅動き
 * @desc 明滅アニメの動き。カーブは →←、ラウンドは →←←→ という動き
 * @type select
 * @option 明滅無し
 * @option カーブ
 * @option ラウンド
 * @default 明滅無し
 *
 * @param 明滅時間
 * @desc 明滅アニメの一周時間。5 なら 5フレーム で一周
 * @default 120
 *
 * @param 明滅幅
 * @desc 外枠明滅アニメの不透明度の変動量。50 なら 50 減ったり増えたり
 * @default 32
 */
 
 
 
 
 
(() => {
    // プラグイン名
    const pluginName = document.currentScript.src.match(/^.*\/(.*).js$/)[1];
    
    
    
    
    
    //--  パラメータ受け取り  --//
    
    
    const parameters = PluginManager.parameters(pluginName);
    
    const keke_ = Number(parameters[""]);
    
    
    
    

    //--  プラグインコマンド  --//
    
    
    // ビネット表示
    PluginManager.registerCommand(pluginName, "ビネット表示", args => {
         // インタープリターを取得
        const preter = plcmPreter;
        // ウェイトをセット
        const time = Number(args["フェードイン時間"]) || 1;
        if (eval(args["ウェイト"]) && time) { preter.wait(time); }
        // ビネットの開始
        startVignette(args);
    });
    
    
    // アイリスエフェクト
    PluginManager.registerCommand(pluginName, "アイリスエフェクト", args => {
        // インタープリターを取得
        const preter = plcmPreter;
        // ウェイトをセット
        const time = Number(args["変更時間"]) || 1;
        if (eval(args["ウェイト"]) && time) { preter.wait(time); }
        // アイリスエフェクトの開始
        startIrisEffect(args);
    });
    
    
    // ビネット削除
    PluginManager.registerCommand(pluginName, "ビネット削除", args => {
        // インタープリターを取得
        const preter = plcmPreter;
        // ウェイトをセット
        const time = Number(args["フェードアウト時間"]) || 1;
        if (eval(args["ウェイト"]) && time) { preter.wait(time); }
        // ビネットの削除
        delVignette(args);
    });
    
    
    
     
    
    //--  共通開始  --//
    
    
    // スプライトキャラクター
    let charaSpritePlcm = null;
    const _Sprite_Character_initialize = Sprite_Character.prototype.initialize;
    Sprite_Character.prototype.initialize = function(character) {
        _Sprite_Character_initialize.call(this, character);
         // イベントなら開始時プラグインコマンドを実行
         charaSpritePlcm = this;
         if (character._eventId && !character._pcStartedKeVnef) {
             runPluginCmdStarting(character.list(), [ /ビネット表示/, /アイリスエフェクト/], "開始時に適用");
             character._pcStartedKeVnef = true;
          }
          charaSpritePlcm = null;
    };
    
    
    // ゲームトループ
    let inBattleOpen = false;
    const _Game_Troop_setup = Game_Troop.prototype.setup;
    Game_Troop.prototype.setup = function(troopId) {
        inBattleOpen = true;
        _Game_Troop_setup.call(this, troopId);
        // 開始時プラグインコマンドを実行
        runPluginCmdStarting(this.troop().pages[0].list, [/ビネット表示/, /アイリスエフェクト/], "開始時に適用");
        inBattleOpen = false;
    };
    
    
    // ウインドウレイヤーの作成
    const _Scene_Base_createWindowLayer = Scene_Base.prototype.createWindowLayer;
    Scene_Base.prototype.createWindowLayer = function() {
        // ビネットレイヤーの作成
        createVignetteLayer(this);
        // ビネットの再形成
        recreateVignette(this);
        _Scene_Base_createWindowLayer.call(this);
    };
    
    
    // スプライトセット・マップ
    const _Spriteset_Map_initialize = Spriteset_Map.prototype.initialize;
    Spriteset_Map.prototype.initialize = function() {
        _Spriteset_Map_initialize.call(this);
        
    };
    
    
    
    
    
    //--  共通更新  --//
    
    
    // スプライトセット・マップ
    const _Spriteset_Map_update = Spriteset_Map.prototype.update;
    Spriteset_Map.prototype.update = function() {
        _Spriteset_Map_update.call(this);
        // ビネットの更新
        updateVignette(this, "map");
    };
    
    
    // スプライトセット・バトル
    const _Spriteset_Battle_update = Spriteset_Battle.prototype.update;
    Spriteset_Battle.prototype.update = function() {
        _Spriteset_Battle_update.call(this);
        // ビネットの更新
        updateVignette(this, "battle");
    };
    
    
    
    
    //--  共通終了  --//
    
    
    // シーンマップ
    const _Scene_Map_terminate = Scene_Map.prototype.terminate;
    Scene_Map.prototype.terminate = function() {
        _Scene_Map_terminate.call(this);
        // ビネットの終了
        endVignette(this, "map");
    };
    
    
    // シーンバトル
    const _Scene_Battle_terminate = Scene_Battle.prototype.terminate;
    Scene_Battle.prototype.terminate = function() {
        _Scene_Battle_terminate.call(this);
        // ビネットの終了
        endVignette(this, "battle");
    };
    
    
    
    
    
    //--  共通処理  --//
    
    
    // ビネットスプライテスの初期化
    function initVignetteSprites(i) {
        // マップ
        if (!$gameParty.inBattle()) {
            if (!$gameTemp._vignetteSpritesMapKe) { $gameTemp._vignetteSpritesMapKe = []; };
            if (!$gameTemp._vignetteSpritesMapBankKe) { $gameTemp._vignetteSpritesMapBankKe = []; };
            if (!$gameTemp._vignetteSpritesMapBankKe[i]) { $gameTemp._vignetteSpritesMapBankKe[i] = []; };
        // バトル
        } else {
            if (!$gameTemp._vignetteSpritesBattleKe) { $gameTemp._vignetteSpritesBattleKe = []; };
            if (!$gameTemp._vignetteSpritesBattleBankKe) { $gameTemp._vignetteSpritesBattleBankKe = []; };
            if (!$gameTemp._vignetteSpritesBattleBankKe[i]) { $gameTemp._vignetteSpritesBattleBankKe[i] = []; };
        }
    };
    
    
    // ビネットスプライテスの取得
    function vignetteSprites(scene) {
        // マップ
        if (!inBattle(scene)) {
            return $gameTemp._vignetteSpritesMapKe;
        // バトル
        } else {
            return $gameTemp._vignetteSpritesBattleKe;
        }
    };
    
    
    // ビネットスプライテスのセット
    function setVignetteSprites(val) {
        // マップ
        if (!$gameParty.inBattle()) {
            $gameTemp._vignetteSpritesMapKe = val;
        // バトル
        } else {
            $gameTemp._vignetteSpritesBattleKe = val;
        }
    };
    
    
    // ビネットスプライテス・バンクの取得
    function vignetteSpritesBank(scene) {
        // マップ
        if (!inBattle(scene)) {
            return $gameTemp._vignetteSpritesMapBankKe;
        // バトル
        } else {
            return $gameTemp._vignetteSpritesBattleBankKe;
        }
    };
    
    
    // ビネットスプライテス・バンクのセット
    function setVignetteSpritesBank(val) {
        // マップ
        if (!inBattle()) {
            $gameTemp._vignetteSpritesMapBankKe = [];
        // バトル
        } else {
            $gameTemp._vignetteSpritesBattleBankKe = [];
        }
    };
    
    
    // ビネットスプライテスのクリア
    function clearVignetteSprites() {
        // マップ
        if (!inBattle()) {
            $gameTemp._vignetteSpritesMapKe = [];
            $gameTemp._vignetteSpritesMapBankKe = [];
        // バトル
        } else {
            $gameTemp._vignetteSpritesBattleKe = [];
            $gameTemp._vignetteSpritesBattleBankKe = [];
        }
    };
    
    
    // バトル中か
    function inBattle(scene) {
        if (scene) {
            return scene.constructor.name == "Scene_Battle";
        } else {
            return $gameParty.inBattle();
        }
    }
    
    
    
    
    
    //--  ビネットの開始  --//
    
    // ビネットレイヤーの作成
    function createVignetteLayer(scene) {
        for (let i = 1; i < 3; i++) {
            sprite = new Sprite();
            scene[`_vignetteLayerKe${i}`] = sprite;
            scene.addChild(sprite);
        };
    };
    
    
    // ビネットの開始
    function startVignette(args) {
        // イニット
        const scene = $gameParty.inBattle() || inBattleOpen ? "battle" : "map";
        const gm = scene == "battle" ? BattleManager : $gameMap;
        // パラムセット
        const p = {};
        p.name = args["名前"];
        p.layer = args["レイヤー"];
        p.insert = args["挿入位置"];
        p.form = args["内枠-形状"];
        // 変動パラメータ
        p.radiusX = Number(args["内枠-半径X"]);
        p.radiusY = Number(args["内枠-半径Y"]);
        p.rounder = Number(args["内枠-丸み"]);
        p.red = Number(args["外枠-カラー赤"]);
        p.green = Number(args["外枠-カラー緑"]);
        p.blue = Number(args["外枠-カラー青"]);
        p.opacity = Number(args["外枠-不透明度"]);
        p.opacityOri = p.opacity;
        p.blur = Number(args["外枠-ぼかし度"]); 
        // その他
        p.offsetX = Number(args["ずらしX"]);
        p.offsetY = Number(args["ずらしY"]);
        // アニメーションのセット
        setAnimation(p, args);
        // フェードイン
        p.fadeTime = Number(args["フェードイン時間"]);
        // フェードのセット
        setFade(p, p.fadeTime, 1);
        // 変数セット
        p.wentX = 0;
        p.wentY = 0;
        p.scale = 1;
        if (!gm._vignettesKe) { gm._vignettesKe = []; }
        // 上に挿入
        if (p.insert == "上") {
            gm._vignettesKe.push(p);
        // 下に挿入
        } else {
            gm._vignettesKe.unshift(p);
            const spriteset = SceneManager._scene._spriteset;
            const sprites = vignetteSprites();
            if (sprites && sprites.length) {
                sprites.unshift(null);
            }
            const spriteBank = vignetteSpritesBank();
            if (spriteBank && spriteBank.length) {
                spriteBank.unshift(null);
            }
        }
    };
    
    
    // アニメーションのセット
    function setAnimation(vignette, args) {
        const ani = args["アニメーション"] ? JSON.parse(args["アニメーション"]) : null;
        if (!ani) { return; }
        // ゆらめき
        const swing = vignette.swing || {};
        swing.moving = ani["ゆらめき動き"] ? ani["ゆらめき動き"] : swing.moving;
        swing.timeMax = ani["ゆらめき時間"] ? Number(ani["ゆらめき時間"]) : swing.timeMax;
        swing.dura = 0;
        swing.pow = ani["ゆらめき幅"] ? Number(ani["ゆらめき幅"]) : swing.pow;
        swing.pre = null;
        vignette.swing = swing;
        // 明滅
        const flick = vignette.flick || {};
        flick.moving = ani["明滅動き"] ? ani["明滅動き"] : flick.moving;
        flick.timeMax = ani["明滅時間"] ? Number(ani["明滅時間"]) : flick.timeMax;
        flick.dura = 0;
        flick.pow = ani["明滅幅"] ? Number(ani["明滅幅"]) : flick.pow;
        flick.pre = null;
        vignette.flick = flick;
        // アニメーションしない時は効果量を戻す
        if (swing.moving == "ゆらめき無し" || !swing.timeMax || !swing.pow) {
            vignette.scale = 1;
            
        }
        if (flick.moving == "明滅無し" || !flick.timeMax || !flick.pow) {
            vignette.opacity = vignette.opacityOri;
        }
    }
    
    
    // フェードのセット
    function setFade(p, fadeTime, rate) {
        if (!fadeTime) { return; }
        p.fadeTime = fadeTime;
        p.fadeDura = 0;
        p.fadeSpeed = p.opacity / p.fadeTime * rate;
        if (rate > 0) { p.opacity = 0; }
    };
    
    
    // ビネットスプライトの作成
    function createVignetteSprite(spriteset, scene, vignette, i) {
        let sprites = vignetteSprites();
        if (sprites && sprites[i]) { return; }
        if (!SceneManager._scene[`_vignetteLayerKe1`]) { return; }
        // イニット
        const gw = Graphics.width;
        const gh = Graphics.height;
        const color = `rgba(${vignette.red}, ${vignette.green}, ${vignette.blue}, 1)`;
        // ビットマップ形成
        const aWidth = gw * 3;
        const aHeight = gh * 3;
        const bitmap = new Bitmap(aWidth, aHeight);
        const context = bitmap._context;
        context.fillStyle = color;
        // ぼかし処理
        let blurH = 0;
        if (vignette.blur) {
            context.shadowColor = color;
            blurH = aHeight;
            context.shadowOffsetX = 0;
            context.shadowOffsetY = blurH;
            context.shadowBlur = vignette.blur;
        }
        // 各形状を描画
        const form = vignette.form;
        const rounder = vignette.rounder;
        const radiusX = vignette.radiusX;
        const radiusY = vignette.radiusY;
        const lengthX = radiusX * 2;
        const lengthY = radiusY * 2;
        const outW = (gw - lengthX) / 2;
        const outH = (gh - lengthY) / 2;
        const squareW = gw - outW * 2;
        const squareH = gh - outH * 2;
        if (form == "スクエア") {
            designSquare(bitmap, gw * 1 + outW, gh * 1 + outH - blurH, squareW, squareH, rounder);
            context.rect(aWidth, 0 - blurH, -aWidth, aHeight);
        } else if (form == "サークル") {
            context.arc(gw * 1.5, gh * 1.5 - blurH, Math.max(lengthX, 0) / 2, 0, Math.PI * 2);
            context.rect(aWidth, 0 - blurH, -aWidth, aHeight);
        } else if (form == "横アーモンド") {
            designAlmond(bitmap, gw * 1 + outW, gh * 1 + outH - blurH, squareW, squareH, "x");
            context.rect(aWidth, 0 - blurH, -aWidth, aHeight);
        } else if (form == "縦アーモンド") {
            designAlmond(bitmap, gw * 1 + outW, gh * 1 + outH - blurH, squareW, squareH, "y");
            context.rect(0, 0  - blurH, aWidth, aHeight);
       } else if (form == "ダイヤ") {
            designDiya(bitmap, gw * 1 + outW, gh * 1 + outH - blurH, squareW, squareH, rounder);
            context.rect(aWidth, 0 - blurH, -aWidth, aHeight);
        } else if (form == "上下帯") {
            designSquare(bitmap, gw * 0, gh * 0 - blurH, gw * 3, gh + outH);
            designSquare(bitmap, gw * 0, gh * 2 - outH - blurH, gw * 3, gh + outH, 0,  "", 0, true);
        } else if (form == "左右帯") {
            designSquare(bitmap, gw * 0, gh * 0 - blurH, gw + outW, gh * 3);
            designSquare(bitmap, gw * 2 - outW, gh * 0 - blurH, gw + outW, gh * 3, 0,  "", 0, true);
        } else if (form == "上帯") {
            designSquare(bitmap, gw * 0, gh * 0 - blurH, gw * 3, gh + outH);
        } else if (form == "下帯") {
            designSquare(bitmap, gw * 0, gh * 2 - outH - blurH, gw * 3, gh + outH);
        } else if (form == "左帯") {
            designSquare(bitmap, gw * 0, gh * 0 - blurH, gw + outW, gh * 3);
        } else if (form == "右帯") {
            designSquare(bitmap, gw * 2 - outW, gh * 0 - blurH, gw + outW, gh * 3);
        }
        context.fill();
        // スプライト形成
        const sprite = new Sprite(bitmap);
        sprite._vignette = vignette;
        // ビネットのチルド
        childVignette(sprite, sprites);
        // ビネットスプライトの初期化
        initVignetteSprites(i);
        sprites = vignetteSprites();
        // 変数セット
        sprites[i] = sprite;
        // アンカー
        sprite.anchor.x = 0.5;
        sprite.anchor.y = 0.5;
        // 位置
        sprite.x = gw * 0.5 + vignette.offsetX;
        sprite.y = gh * 0.5 + vignette.offsetY;
        // 不透明度
        sprite.opacity = vignette.opacity;
        // リチルド
        if (sprites.length >= 2) {
            sprites.forEach(s => {
                childVignette(s);
            }, this);
        }
    };
    
    
    // ビネットのチルド
    function childVignette(sprite) {
        if (!sprite) { return; }
        const scene = SceneManager._scene;
        const vignette = sprite._vignette;
        const layerId = vignette.layer.match(/レイヤー(\d+)/)[1];
        const layer = scene[`_vignetteLayerKe${layerId}`];
        if (!layer) { return; }
        layer.addChild(sprite);
    };
    
    
    // ビネットのリムーブ
    function removeVignette(sprite) {
        if (!sprite) { return; }
        const scene = SceneManager._scene;
        const vignette = sprite._vignette;
        const layerId = vignette.layer.match(/レイヤー(\d+)/)[1];
        const layer = scene[`_vignetteLayerKe${layerId}`];
        if (!layer) { return; }
        layer.removeChild(sprite);
    };
    
    
    // アイリスエフェクトの開始
    function startIrisEffect(args) {
        const scene = $gameParty.inBattle() || inBattleOpen ? "battle" : "map"
        const gm = scene == "battle" ? BattleManager : $gameMap;
        const vignettes = gm._vignettesKe;
        if (!vignettes) { return; }
        // ターゲット情報を取得
        let names = args["名前ターゲット"];
        let ids = args["ターゲットID"];
        if (names) { names = names.replace(/\s/g, "").split(","); }
        if (ids) { ids = ids.replace(/\s/g, "").split(",").map(id => Number(id) - 1); }
        const targets = [];
        // ターゲットを取得
        vignettes.forEach((vnt, i) => {
            let ok = false;
            if (names && names.some(n => vnt.name.includes(n))) { ok = true; }
            if (ids && ids.includes(i)) { ok = true }
            if (!ok) { return; }
            // パラムセット
            const iris = {};
            iris.timeMax = Number(args["変更時間"]) || 1;
            iris.dura = 0;
            iris.span = Number(args["更新間隔"]);
            let  easing = args["イージング"];
            easing = easing == "イージング" ? "e" : easing == "イージングアウト" ? "eo" : easing == "イージングイン" ? "ei" : null;
            vnt.form = args["内枠-形状"] ? args["内枠-形状"] : vnt.form;
            // 各変動量
            if (args["内枠-半径X"]) {
                iris.radiusXDrift = makeDrift(args["内枠-半径X"], vnt.radiusX, iris.timeMax, easing, "半径X");
            }
            if (args["内枠-半径Y"]) {
                iris.radiusYDrift = makeDrift(args["内枠-半径Y"], vnt.radiusY, iris.timeMax, easing, "半径Y");
            }
            if (args["内枠-丸み"]) {
                iris.rounderDrift = makeDrift(args["内枠-丸み"], vnt.rounder, iris.timeMax, easing, "丸み");
            }
            if (args["外枠-カラー赤"]) {
                iris.redDrift = makeDrift(args["外枠-カラー赤"], vnt.red, iris.timeMax, easing, "カラー赤");
            }
            if (args["外枠-カラー緑"]) {
                iris.greenDrift = makeDrift(args["外枠-カラー緑"], vnt.green, iris.timeMax, easing, "カラー緑");
            }
            if (args["外枠-カラー青"]) {
                iris.blueDrift = makeDrift(args["外枠-カラー青"], vnt.blue, iris.timeMax, easing, "カラー青");
            }
            if (args["外枠-不透明度"]) {
                iris.opacityDrift = makeDrift(args["外枠-不透明度"], vnt.opacity, iris.timeMax, easing, "不透明度");
            }
            if (args["外枠-ぼかし度"]) {
                iris.blurDrift = makeDrift(args["外枠-ぼかし度"], vnt.blur, iris.timeMax, "ぼかし度");
            }
            // 位置をずらす
            if (args["ずらしX"]) { vnt.offsetX = Number(args["ずらしX"]); }
            if (args["ずらしY"]) { vnt.offsetY = Number(args["ずらしY"]); }
            // アニメーションのセット
            setAnimation(vnt, args);
            // その他
            vnt.irisEffect = iris || 1;
            // 時間 0 の時はすぐ更新
            if (!Number(args["変更時間"])) {
                const spriteset = SceneManager._scene._spriteset;
                if (spriteset) { updateIrisEffect(spriteset, scene, vnt, i, true); }
            }
        }, this);
    };
    
    
    // 変動の作成
    function makeDrift(tage, current, time, easing, word) {
        if (!tage) { return; }
        const d = {};
        d.timeMax = time || 1;
        d.dura = 0;
        d.start = roundDecimal(current, 1000000);
        d.vol = Number(tage) - d.start;
        d.end = d.vol;
        d.easing = easing;
        d.speed = d.vol / time;
        d.total = 0;
        d.pre = 0;
        return d;
    };
    
    
    // ビネットの再形成
    function recreateVignette(scene) {
        // メイン
        const sprites = vignetteSprites(scene);
        if (sprites) {
            sprites.forEach(sprite => {
                if (!sprite) { return; }
                childVignette(sprite);
            }, this);
        }
        // バンク
        const spriteBank = vignetteSpritesBank(scene);
        if (spriteBank) {
            spriteBank.forEach(sprites => {
                if (!sprites) { return; }
                sprites.forEach(sprite => {
                    if (!sprite) { return; }
                    childVignette(sprite);
                }, this);
            }, this);
        }
    };
    
    
    
    
    
    //--  ビネットの更新  --//
    
    
    // ビネットの更新
    function updateVignette(spriteset, scene) {
        const gm = scene == "battle" ? BattleManager : $gameMap;
        if (!gm._vignettesKe || !gm._vignettesKe.length) { return; }
        const vignettes = gm._vignettesKe;
        // ひとつずつ処理
        let del = false;
        vignettes.forEach((vignette, i) => {
            // アイリスエフェクトの更新
            updateIrisEffect(spriteset, scene, vignette, i);
            // ビネットスプライトの形成
            createVignetteSprite(spriteset, scene, vignette, i);
            // ビネットのフェード
            fadeVignette(vignette);
            // ビネットのゆらめき
            swingVignette(vignette);
            // ビネットの明滅
            flickVignette(vignette);
            // ビネットスプライトの更新
            updateVignetteSprite(spriteset, scene, vignette, i);
            // ビネット消去の更新
            const d = updateVignetteDel(spriteset, scene, vignette, vignettes, i);
            del = del || d;
        }, this);
        // null を消去
        if (del) {
            gm._vignettesKe = vignettes.filter(vnt => vnt);
            setVignetteSprites(vignetteSprites().filter(s => s));
        }
    };
    
    
    // ビネットのフェード
    function fadeVignette(vignette) {
        if (!vignette.fadeTime) { return; }
        const v = vignette;
        // 不透明度を変更
        v.opacity += v.fadeSpeed;
        // カウント
        v.fadeDura++;
        // 終了
        if (v.fadeDura >= v.fadeTime) {
            v.opacity = v.opacityOri;
            v.fadeTime = 0;
        }
    };
    
    
    // ビネットのゆらめき
    function swingVignette(vignette) {
        if (!vignette.swing) { return; }
        const swing = vignette.swing;
        if (swing.moving == "ゆらめき無し" || !swing.timeMax || !swing.pow) { return; }
        // パラメータ変動
        if (swing.pre) { vignette.scale -= swing.pre; }
        if (swing.moving == "カーブ") {
            swing.pre = Math.sin(Math.PI * (swing.dura / swing.timeMax * 1)) * swing.pow;
        } else {
            swing.pre = Math.sin(Math.PI * (swing.dura / swing.timeMax * 2)) * swing.pow;
        }
        vignette.scale += swing.pre;
        // カウントを加算
        swing.dura++;
        // ループ
        if (swing.dura >= swing.timeMax) {
            swing.dura = 0;
            //vignette.scale = 1;
        }
    };
    
    
    // ビネットの明滅
    function flickVignette(vignette) {
        if (!vignette.flick) { return; }
        if (vignette.fadeTime) { return; }
        const flick = vignette.flick;
        if (flick.moving == "明滅無し" || !flick.timeMax || !flick.pow) { return; }
        // パラメータ変動
        if (flick.pre) { vignette.opacity -= flick.pre; }
        if (flick.moving == "カーブ") {
            flick.pre = Math.sin(Math.PI * (flick.dura / flick.timeMax * 1)) * flick.pow;
        } else {
            flick.pre = Math.sin(Math.PI * (flick.dura / flick.timeMax * 2)) * flick.pow;
        }
        vignette.opacity += flick.pre;
        // カウントを加算
        flick.dura++;
        // ループ
        if (flick.dura >= flick.timeMax) {
            flick.dura = 0;
        }
    };
    
    
    // ビネットスプライトの更新
    function updateVignetteSprite(spriteset, scene, vignette, i) {
        const sprites = vignetteSprites();
        if (!sprites) { return; }
        const sprite = sprites[i];
        if (!sprite) { return; }
        // スケール
        sprite.scale.x = vignette.scale;
        sprite.scale.y = vignette.scale;
        // 不透明度
        sprite.opacity = vignette.opacity;
    };
    
    
    // ビネット消去の更新
    function updateVignetteDel(spriteset, scene, vignette, vignettes, i) {
        if (!vignette.delFlag) { return false; }
        if (vignette.fadeTime) { return false; }
        const sprites = vignetteSprites();
        if (!sprites) { return false; }
        // データ消去
        vignettes[i] = null;
        // スプライト消去
        removeVignette(sprites[i]);
        sprites[i] = null;
        return true;
    };
    
    
    // アイリスエフェクトの更新
    function updateIrisEffect(spriteset, scene, vignette, i, instant = false) {
        if (!vignette.irisEffect) { return; }
        const change = vignette.irisEffect;
        // 各パラムを変動
        if (change.radiusXDrift) { vignette.radiusX += updateDrift(change.radiusXDrift, "半径X"); }
        if (change.radiusYDrift) { vignette.radiusY += updateDrift(change.radiusYDrift, "半径Y"); }
        if (change.rounderDrift) { vignette.rounder += updateDrift(change.rounderDrift, "丸み"); }
        if (change.redDrift) { vignette.red += updateDrift(change.redDrift, "カラー赤"); }
        if (change.greenDrift) { vignette.green += updateDrift(change.greenDrift, "カラー緑"); }
        if (change.blueDrift) { vignette.blue += updateDrift(change.blueDrift, "カラー青"); }
        if (change.opacityDrift) {
            const plus = updateDrift(change.opacityDrift, "不透明度");
            vignette.opacity += plus;
            vignette.opacityOri += plus;
        }
        if (change.blurDrift) { vignette.blur += updateDrift(change.blurDrift, "ぼかし度"); }
        // カウント
        change.dura++;
        // スプライトを再描画
        const sprites = vignetteSprites();
        const spriteBank = vignetteSpritesBank();
        const spriteOk = sprites && sprites[i];
        const duraOk = change.dura % change.span == 0 || change.dura >= change.timeMax;
        if (spriteOk && duraOk) {
            // バンク処理
            if (!instant){
                // バンクをひとつ消去
                if (spriteBank[i].length) {
                    const delSprite = spriteBank[i].shift();
                    removeVignette(delSprite);
                }
                // スプライトをバンクに退避
                spriteBank[i].push(sprites[i]);
            } else {
                setTimeout(removeVignette, 50, sprites[i]);
            }
            // 消す
            sprites[i] = null;
        }
        // 終了
        if (change.dura >= change.timeMax) {
            vignette.irisEffect = null;
            // バンクを消去
            if (spriteBank) {
                spriteBank[i].forEach(sprite => {
                    removeVignette(sprite);
                }, this);
                spriteBank[i] = null;
            }
        }
    };
    
    
    // 変動の更新
    function updateDrift(d, word) {
        let r = 0;
        d.dura++;
        // イージング
        if (d.easing) {
            let next = 0;
            if (d.easing == "eo") {
                next = Math.sin(Math.PI * (d.dura / d.timeMax * 0.5)) * d.vol;
            } else if (d.easing == "ei") {
                next = Math.sin(Math.PI * (d.dura / d.timeMax * 0.5 + 1.5)) * d.vol + d.vol;
            } else if (d.easing == "e") {
                next = (Math.sin(Math.PI * (d.dura / d.timeMax * 1 + 1.5)) * d.vol + d.vol) / 2;
            }
            r = next - d.pre;
            d.pre = next;
        // 通常
        } else {
            r = d.speed;
        }
        d.total += r;
        // 終了
        if (d.dura >= d.timeMax) {
            // 終了値に合わせる
            r += roundDecimal(d.end - d.total, 1000000);
            d.num--;
            d.dura = 0;
            d.total = 0;
        }
        return r;
    };
    
    
    
    
    
    //--  ビネットの終了  --//
    
    
    // ビネットの削除
    function delVignette(args) {
        const gm = $gameParty.inBattle() ? BattleManager : $gameMap;
        if (!gm._vignettesKe) { return }
        const fadeTime = Number(args["フェードアウト時間"]);
        // すべて削除
        if (eval(args["すべて削除"])) { clearVignette(gm, fadeTime); }
        // IDで削除
        if (args["IDで削除"]) { eraseVignette(gm, args["IDで削除"], fadeTime); }
        // 名前で削除
        if (args["名前で削除"]) { eraseVignette(gm, null, args["名前で削除"], fadeTime); }
    };
    
    
    // ビネットのクリア
    function clearVignette(gm, fadeTime) {
        if (!gm._vignettesKe) { return; }
        // データ消去
        gm._vignettesKe.forEach(vnt => {
            vnt.delFlag = true;
            // フェードのセット
            setFade(vnt, fadeTime, -1);
        }, this);
    };
    
    
    // ビネットの消去
    function eraseVignette(gm, ids, names, fadeTime) {
        const vignettes = gm._vignettesKe;
        if (!vignettes) { return; }
        if (ids) { ids = ids.replace(/\s/g, "").split(",").map(id => Number(id) - 1); }
        if (names) { names = names.replace(/\s/g, "").split(","); }
        const dels = [];
        // データ消去
        vignettes.forEach((vnt, i) => {
            if (ids && !ids.includes(i)) { return; } else
            if (names && !names.some(n => vnt.name.includes(n))) { return; }
            vnt.delFlag = true;
            // フェードのセット
            setFade(vnt, fadeTime, -1);
        }, this);
    };
    
    
    // ビネットの終了
    function endVignette(scene, type) {
        const nextScene = SceneManager._nextScene.constructor.name;
        // シーン終了判定
        if (type == "map") {
            if (nextScene != "Scene_Map") { return; }
        } else if (type == "battle") {
            if (nextScene != "Scene_Map") { return; }
        }
        // ビネットのクリア
        const gm = type == "battle" ? BattleManager : $gameMap;
        clearVignette(gm);
        // スプライトのクリア
        clearVignetteSprites();
    };
    
    
    
    
    
    //--  計算基本 /ベーシック  --//
    
    // 小数点を丸める
    function roundDecimal(val, rate) {
        const newVal = Math.floor(val* rate) / rate
        return newVal;
    };
    
    
    
    
    
    //--  プラグインコマンド基本 /ベーシック  --//
    
    
    // プラグイン呼び出しインタープリターを保存
    let plcmPreter = null;
    const _PluginManager_callCommand = PluginManager.callCommand;
    PluginManager.callCommand = function(self, pluginName, commandName, args) {
        plcmPreter = self;
        _PluginManager_callCommand.call(this, self, pluginName, commandName, args);
        plcmPreter = null;
    };
    
    
    
    
    
    //--  開始時プラグインコマンド /ベーシック  --//
    
    
    // 開始時のプラグインコマンド実行
    function runPluginCmdStarting(list, regs = [], condition = "") {
        if (!list || !list.length) { return; }
        // リスト走査するか
        let can = false;
        for (cmd of list) {
            can = isCanPluginCmd(cmd, regs, condition);
            if (can) { break; }
        }
        if (!can) { return; }
        // するなら開始時用インタープリターを作成
        const startingIp = new Game_InterpreterStartingKeVnef();
        startingIp.setup(list, regs, condition);
        while (1) {
            if (!startingIp.executeCommand()) { break; }
        }
    };
    
    
    // 対象のプラグインコマンドか
    function isCanPluginCmd(cmd, regs = [], condition = "") {
        if (cmd.code != 357) { return false; }
        let result = false;
        const params = cmd.parameters;
        const args = params[3];
        let condiOk = condition ? false : true;
        if (eval(args[condition])) { condiOk = true; }
        const regsOk = params[1] ? regs.filter(reg => params[1].match(reg)).length : false;
        if (regsOk && condiOk) { result = true; }
        return result;
    };
    
    
    // 開始時用インタープリター
    function Game_InterpreterStartingKeVnef() {
        this.initialize(...arguments);
    }
    
    Game_InterpreterStartingKeVnef.prototype = Object.create(Game_Interpreter.prototype);
    Game_InterpreterStartingKeVnef.prototype.constructor = Game_InterpreterStartingKeVnef;
    
    // セットアップ
    Game_InterpreterStartingKeVnef.prototype.setup = function(list, regs, condition) {
        Game_Interpreter.prototype.setup.call(this, list);
        this._regsKe = regs;
        this._conditionKe = condition;
    };
    
    // コマンド実行
    Game_InterpreterStartingKeVnef.prototype.executeCommand = function() {
        const cmd = this.currentCommand();
        if (cmd) {
            this._indent = cmd.indent;
            if (this.canExecute(cmd)) {
                const methodName = "command" + cmd.code;
                if (typeof this[methodName] === "function") {
                    if (!this[methodName](cmd.parameters)) {
                        return false;
                    }
                }
            }
            this._index++;
        } else {
            return false;
        }
        return true;
    };
    
    // コマンド実行するか
    Game_InterpreterStartingKeVnef.prototype.canExecute = function(cmd) {
        result = false;
        if (cmd.code == 111) { result = true; }
        if (cmd.code == 411) { result = true; }
        if (cmd.code == 117) { result = true; }
        if (cmd.code == 357) {
            result = isCanPluginCmd(cmd, this._regsKe, this._conditionKe);
        }
        return result;
    };
    
    // 開始時コモンイベントのセットアップ
    Game_InterpreterStartingKeVnef.prototype.setupChild = function(list, eventId) {
        if (!this._childInterpreter) { this._childInterpreter = new Game_InterpreterStartingKeVnef(this._depth + 1); }
        this._childInterpreter.setup(list, this._regsKe, this._conditionKe);
        while (1) {
            if (!this._childInterpreter.executeCommand()) { break; }
        }
    };
    
    
    
    
    
    //--  図形描画 /ベーシック  --//
    
    
    // スクエアのデザイン
    function designSquare(bitmap, x, y, width, height,  round = 0, corner = "", lineW = 0, keep = false) {
        const context = bitmap._context;
        if (!keep) { context.beginPath(); }
        const c1 = corner.includes("1") ? 0 : round;    // 左上
        const c2 = corner.includes("2") ? 0 : round;    // 左下
        const c3 = corner.includes("3") ? 0 : round;    // 右上
        const c4 = corner.includes("4") ? 0 : round;    // 右下
        context.moveTo(x +  c1, y);
        context.lineTo(x + width - c3, y);
        context.quadraticCurveTo(x + width, y, x + width, y + c3);
        context.lineTo(x + width, y + height - c4);
        context.quadraticCurveTo(x + width, y + height, x + width - c4, y + height);
        context.lineTo(x + c2, y + height);
        context.quadraticCurveTo(x, y + height, x, y + height - c2);
        context.lineTo(x, y + c1);
        if (c1) {
            context.quadraticCurveTo(x, y, x + c1, y);
        } else {
            context.lineTo(x, y - lineW / 2);
        }
    };
    
    
    // アーモンドのデザイン
    function designAlmond(bitmap, x, y, width, height, way = "x", keep) {
        const context = bitmap.context;
        if (!keep) { context.beginPath(); }
        if (way == "x") {
            context.moveTo(x, y + height / 2);
            context.quadraticCurveTo(x + width / 2 - 1, y - height / 2, x + width, y + height / 2);
            context.quadraticCurveTo(x + width / 2, y + height * 1.5, x , y + height / 2);
        } else if (way == "y") {
            context.moveTo(x + width / 2, y);
            context.quadraticCurveTo(x - width / 2, y + height / 2, x + width / 2, y + height);
            context.quadraticCurveTo(x + width * 1.5, y + height / 2, x + width / 2 , y);
        }
    };
        
    
    // ダイヤのデザイン
    function designDiya(bitmap, x, y, width, height, round = 0, corner = "", keep) {
        const context = bitmap.context;
        if (!keep) { context.beginPath(); }
        const c1 = corner.includes("1");    // 左上
        const c2 = corner.includes("2");    // 左下
        const c3 = corner.includes("3");    // 右上
        const c4 = corner.includes("4");    // 右下
        if (c1) {
            context.moveTo(x, y);
            context.lineTo(x + width / 2, y);
        } else {
            context.moveTo(x + width / 2, y);
        }
        if (c3) {
            context.lineTo(x + width, y);
            context.lineTo(x + width, y + height / 2);
        } else {
            context.quadraticCurveTo(x + width * 3/4 + round, y + height * 1/4 - round, x + width, y + height / 2);
        }
        if (c4) {
            context.lineTo(x + width, y + height);
            context.lineTo(x + width / 2, y + height);
        } else {
            context.quadraticCurveTo(x + width * 3/4 + round, y + height * 3/4 + round, x + width / 2, y + height);
        }
        if (c2) {
            context.lineTo(x, y + height);
            context.lineTo(x, y + height / 2);
        } else {
            context.quadraticCurveTo(x + width * 1/4 - round, y + height * 3/4 + round, x, y + height / 2);
        }
        if (c1) {
            context.lineTo(x, y);
        } else {
            context.quadraticCurveTo(x + width * 1/4 - round, y + height * 1/4 - round, x + width / 2, y);
        }
    };
    
})();