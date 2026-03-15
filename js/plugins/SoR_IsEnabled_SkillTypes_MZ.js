//=============================================================================
// SoR_IsEnabled_SkillTypes_MZ.js
// MIT License (C) 2020 蒼竜 @soryu_rpmaker
// http://opensource.org/licenses/mit-license.php
// ----------------------------------------------------------------------------
// Latest version v1.01 (2020/08/20)
//=============================================================================

/*:ja
* @plugindesc ＜スキル封印時コマンド封印化対応＞
* @author 蒼竜　@soryu_rpmaker
* @help
* RPGツクールMVデフォルトの仕様では、魔法や必殺技を封印すると
* そのカテゴリに属するスキルが使用不可（選択不可）となります。
* 戦闘中、アクターが対応するステートにかかっているとき
* 当該コマンドそのものを使用不可にします。
*
* 本プラグインは、SoR_BattleRingCommandの副機能
* (使用不可コマンドを専用アイコンで表示する演出) のために
* 用意されたものであるため、利用している他プラグインで代用可能な場合は
* 導入の必要はありません。
*
* -----------------------------------------------------------
* バージョン情報
* -----------------------------------------------------------
* v1.01 (2020/08/20)       MZバージョン初版
* @target MZ
* @url http://dragonflare.dip.jp/dcave/
*/
/*:
* @plugindesc <Disable actor commands by skill/spells sealing states>
* @author @soryu_rpmaker
* @help
* In default of RPGMV, when an actor is sealed its arts or magic spells,
* skills which are categorized into sealed types are disabled.
* This plugin changes the feature to disable the actor commands
* under such sealing states.
*
* This is presented to support the additional feature of 
* SoR_BattleRingCommand.js (Draw disabled command icon on the ring).
* If you have already installed similar plugins,
* you do not have to install this plugin.
*
* -----------------------------------------------------------
* Version Info.
* -----------------------------------------------------------
* v1.01 (Aug. 20th, 2020)       First edition ported for MZ
* @target MZ
* @url http://dragonflare.dip.jp/dcave/index_e.php
*/

var SoR_IEST_AC_addSkillCommands = Window_ActorCommand.prototype.addSkillCommands;
Window_ActorCommand.prototype.addSkillCommands = function() {
	SoR_IEST_AC_addSkillCommands.call(this);
	for(let i=0; i < this._list.length; i++) this._list[i].enabled = !this._actor.isSkillTypeSealed(this._list[i].ext);	
};