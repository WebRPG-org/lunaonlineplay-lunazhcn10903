// Gorinju.js Ver.1.0.1
// MIT License (C) 2021 あわやまたな
// http://opensource.org/licenses/mit-license.php

/*:
* @target MZ
*
* @plugindesc 新たな消滅エフェクトを追加します。
* @author あわやまたな (Awaya_Matana)
* @url https://awaya3ji.seesaa.net/
* @help 敵キャラのメモ欄に<gorinju>と書き込むことで使用できます。
*
* [更新履歴]
* 2021/07/16：Ver.1.0.0　公開。
* 2021/07/21：Ver.1.0.1　関数をより最適に。
*
* @param angle
* @text 角度
* @desc 吹っ飛ぶ角度。六十分法で入力してください。
* @default 225
* @type number
* @max 360
*
* @param angularVelocity
* @text 角速度
* @desc 1フレームに何度回転させるか。
* @default 7
* @type number
*
* @param speed
* @text 速度
* @desc フレーム毎ピクセル
* @default 20
* @type number
*
* @param effectDuration
* @text 効果時間
* @desc 処理が終わるまでの時間。
* @default 60
* @type number
*
* @param effectLag
* @text 遅延
* @desc 処理が始まるまでの遅延。
* @default 45
* @type number
*
* @param collapseSound
* @text 消滅音
* @desc 
* @default {"name":"Explosion5","volume":"90","pitch":"100","pan":"0"}
* @type struct<sound>
* 
*/

/*~struct~sound:
*
* @param name
* @text 名前
* @desc 選択したファイルを再生します。
* @default 
* @type file
* @dir audio/se
*
* @param volume
* @text 音量
* @desc オーディオ再生の音量です。
* @default 
* @type number
*
* @param pitch
* @text ピッチ
* @desc オーディオ再生のピッチです。
* @default 
* @type number
*
* @param pan
* @text 位相
* @desc オーディオ再生の位相です。
* @default 
* @min -100
* @max 100
* @type number
*/

'use strict'
{
	//MV or MZ?
	//const vorz = Utils.RPGMAKER_NAME === "MZ";
	
	//プロパティの要素を数値に変換
	const propertyStrToNum = obj => {
		for (const key in obj) {
			if (key !== "name") {
				obj[key] = Number(obj[key]);
			}
		}
	};

	//プラグイン名取得
	const pluginName = document.currentScript.src.replace(/^.*\/(.*).js$/, function() {
		return arguments[1];
	});
	
	//プラグインパラメーター取得
	const parameter = PluginManager.parameters(pluginName);
	const collapseSound = JSON.parse(parameter.collapseSound);
	propertyStrToNum(collapseSound);

	const angle  = Number(parameter.angle);
	const speed  = Number(parameter.speed);
	const angularVelocity  = Math.round(Number(parameter.angularVelocity) * 10**8 * Math.PI / 180)/10**8;
	const pi2  = Math.round(2 * 10**8 * Math.PI)/10**8;
	const effectDuration = Number(parameter.effectDuration) + Number(parameter.effectLag);
	const effectLag =  Number(parameter.effectDuration);

	//角度の変換と速度の分解
	const rad	 = Math.round(angle * 10**8 * Math.PI / 180)/10**8;
	const speedX = Math.round(speed * 10**5 *Math.cos(rad))/10**5;
	const speedY = Math.round(speed * 10**5 *Math.sin(rad))/10**5;

	//敵消滅時に使用するデータID
	const traitsDataId = 1658258484428;
	
	//=============================================================================
	// rmmz_scenes.js
	//=============================================================================
	//システムサウンド追加
	let collapseSoundIndex;
	const addGorinjuSound = function() {
		collapseSoundIndex = $dataSystem.sounds.length;
		$dataSystem.sounds[collapseSoundIndex] = collapseSound;
	};
	//特徴追加
	const addGorinjuTraits = function() {
		for (let i = $dataEnemies.length -1;i>0;i--) {
			const data = $dataEnemies[i];
			if (data.meta["gorinju"]) {
				data.traits[data.traits.length] = {code: 63, dataId: traitsDataId, value: 1};
			}
		}
	};
	//上記をデータベースロード後にねじ込む
	const _Scene_Boot_isReady  = Scene_Boot.prototype.isReady;
	Scene_Boot.prototype.isReady = function() {
		if (_Scene_Boot_isReady.call(this)) {
			addGorinjuSound();
			addGorinjuTraits();
		}
		return _Scene_Boot_isReady.call(this);
	};
	
	//=============================================================================
	// rmmz_managers.js
	//=============================================================================
	//消滅音の再生
	SoundManager.playGorinjuCollapse = function() {
		this.playSystemSound(collapseSoundIndex);
	};
	
	//=============================================================================
	// rmmz_objects.js
	//=============================================================================	
	//消滅開始
	const _Game_Enemy_performCollapse = Game_Enemy.prototype.performCollapse;
	Game_Enemy.prototype.performCollapse = function() {
		_Game_Enemy_performCollapse.call(this);
		Game_Battler.prototype.performCollapse.call(this);
		if (this.collapseType() === traitsDataId) {
			this.requestEffect("gorinjuCollapse");
			//SoundManager.playGorinjuCollapse();
		}
	};
	
	//=============================================================================
	// rmmz_sprites.js
	//=============================================================================

	//バトラーに角度の概念を追加
	const _Sprite_Battler_initMembers = Sprite_Battler.prototype.initMembers;
	Sprite_Battler.prototype.initMembers = function() {
		_Sprite_Battler_initMembers.call(this);
		this._rotation = 0;
	};
	//角度の更新
	const _Sprite_Battler_updateMain = Sprite_Battler.prototype.updateMain;
	Sprite_Battler.prototype.updateMain = function() {
		_Sprite_Battler_updateMain.call(this);
		this.updateRotation();
	};

	Sprite_Battler.prototype.updateRotation = function() {
		this.rotation = this._rotation = this._rotation %pi2;
	};
	//吹っ飛びの開始
	Sprite_Enemy.prototype.startGorinjuCollapse = function() {
		this._effectDuration = effectDuration;
		this._appeared = false;
	};
	
	const _Sprite_Enemy_startEffect = Sprite_Enemy.prototype.startEffect;
	Sprite_Enemy.prototype.startEffect = function(effectType) {
		this._effectType = effectType;
		if (this._effectType === "gorinjuCollapse") {
			playngGorinju = true;
			console.log("ご臨終、だな。")
			this.startGorinjuCollapse();
		}
		_Sprite_Enemy_startEffect.call(this,effectType);
	};
	//吹っ飛びの更新
	let offsetX = 0;
	let offsetY = 0;
	let playngGorinju = false;
	const _Sprite_Enemy_updateEffect = Sprite_Enemy.prototype.updateEffect;
	Sprite_Enemy.prototype.updateEffect = function() {
		if (this._effectType === "gorinjuCollapse") {
			this.setupEffect();
			if (this._effectDuration > 0) {
				this._effectDuration--;
				this.updateGorinjuCollapse();
				if (this._effectDuration === 0) {
					this._effectType = null;
					this._offsetX = offsetX = 0;
					this._offsetY = offsetY = 0;
					this._rotation = 0;
					this.opacity = 0;
					playngGorinju = false;
				}
			}
		} else {
			_Sprite_Enemy_updateEffect.call(this);
		}
	};
	
	Sprite_Enemy.prototype.updateGorinjuCollapse = function() {
		if(this._effectDuration === effectLag ) SoundManager.playGorinjuCollapse();
		if(this._effectDuration <= effectLag ){
			/*this.blendMode = 1;
			this.setBlendColor([255, 128, 128, 128]);*/
			offsetX = this._offsetX;
			this._offsetX += speedX;
			this._offsetY += speedY;
			this._rotation += angularVelocity;
			offsetX = this._offsetX-offsetX;
			offsetY = this._offsetY;
		}
	};
	//消滅時にポップアップを残す。
	const _Sprite_Damage_update = Sprite_Damage.prototype.update;
	Sprite_Damage.prototype.update = function() {
		_Sprite_Damage_update.call(this);
		if (playngGorinju && this._duration === 0) this._duration=1;
	};
	const _Sprite_Damage_updateOpacity = Sprite_Damage.prototype.updateOpacity;
	Sprite_Damage.prototype.updateOpacity = function() {
		if (playngGorinju) {
			this.opacity = 255;
		} else {
			_Sprite_Damage_updateOpacity.call(this);
		}
	};
	Sprite_Damage.prototype.updateChild = function(sprite) {
		sprite.dy += 0.5;
		sprite.ry += sprite.dy;
		if (sprite.ry >= 0) {
			sprite.ry = 0;
			sprite.dy *= -0.6;
		}
		sprite.x += offsetX*0.5;
		sprite.y = offsetY || Math.round(sprite.ry);
		sprite.setBlendColor(this._flashColor);
	};


}