/*:
 * @plugindesc プレイヤーキャラの位置や任意の位置・任意のIDのイベントを起動します。
 * @author hiz
 *
 * @help
 * このプラグインは以下の機能を持ちます。
 * ・プレイヤーキャラの位置のイベントを起動します。
 *　 ※ 移動床などで移動後に続けてイベントを起動したい場合等に利用できます。
 * ・プレイヤーキャラからの相対座標又は絶対座標で指定した位置のイベントを起動します。
 * 　※ 選択肢によってイベントを起動する場合などに利用できます。
 * ・指定IDのイベントを起動します。
 * 　※ 汎用的に利用できます。IDには変数も指定できます。
 *
 * 注意点
 *   ・起動されるイベントのページは通常の起動と同じく、
 *     出現条件を満たす最も大きいページ数のページとなります。
 *
 *   ・イベントは、現在のイベント処理が完了した後に実行されます。
 *
 * スクリプトコマンド
 *   hzstartevent                         # プレイヤーキャラの位置のイベントを起動します。
 *   hzstartevent rel [x] [y]             # プレイヤーキャラから右にXマス、下にYマス移動した位置にあるイベントを起動します。
 *   hzstartevent abs [x] [y]             # 座標（X、Y）の位置にあるイベントを起動します。
 *   hzstartevent id [id]                 # イベントID[id]のイベントを起動します。
 *
 *  例）
 *   hzstartevent                         # プレイヤーキャラの位置のイベントを起動します。
 *   hzstartevent rel 3 2                 # プレイヤーキャラから右に3マス、下に2マス移動した位置にあるイベントを起動します。
 *   hzstartevent abs 3 4                 # 座標（3, 4）の位置にあるイベントを起動します。
 *   hzstartevent id 2                    # イベントID2のイベントを起動します。
 *   hzstartevent id \V[1]                # 変数1のイベントIDのイベントを起動します。
 *
 * ※ パラメータには制御文字も指定できます。
 * ※ 「hzstartevent」は小文字大文字どちらでもOKです。
 */

function HzStartEvent() {}

(function() {
  function convertEscape(txt) {
    return Window_Base.prototype.convertEscapeCharacters(txt)
  };

  var _Game_Interpreter_pluginCommand =
    Game_Interpreter.prototype.pluginCommand;
  Game_Interpreter.prototype.pluginCommand = function(command, args) {
    _Game_Interpreter_pluginCommand.call(this, command, args);
    if (command.toUpperCase() === 'HZSTARTEVENT') {
      if (args.length == 0) {
        // プレイヤーキャラの位置のイベントを起動
        var x = $gamePlayer.x;
        var y = $gamePlayer.y;
        var event = getEventByPos(x, y);
        startEvent(event);
      } else {
        var type = args[0];
        if (type.toUpperCase() === 'REL') {
          //  プレイヤーキャラから右にXマス、下にYマス移動した位置にあるイベントを起動
          var dx = Number(convertEscape(args[1]));
          var dy = Number(convertEscape(args[2]));
          var x = $gamePlayer.x + dx;
          var y = $gamePlayer.y + dy;
          console.log(x + "," + y);
          var event = getEventByPos(x, y);
          startEvent(event);
        } else if (type.toUpperCase() === 'ABS') {
          // 座標（X、Y）の位置にあるイベントを起動
          var x = Number(convertEscape(args[1]));
          var y = Number(convertEscape(args[2]));
          var event = getEventByPos(x, y);
          startEvent(event);
        } else if (type.toUpperCase() === 'ID') {
          // イベントID[id]のイベントを起動
          var id = Number(convertEscape(args[1]));
          var event = $gameMap.event(id);
          startEvent(event);
        }
      }
    }
  }

  /**
   * 座標(x, y)のイベントのIDを取得
   */
  function getEventByPos(x, y) {
    var targets = $gameMap.events().filter(function(event) {
      return event.x == x && event.y == y;
    });
    if (targets.length === 0) return null;
    return targets[0];
  }

  /**
   * 指定イベントの起動
   */
  function startEvent(event) {
    if (event == null) return;
    event.start();
  }
})();
