//=============================================================================
//
//=============================================================================
/*:
 * @target MV MZ
 * @plugindesc 储存并重定向文件名[MV/MZ通用][V1.0.2]
 * @author Qiu Jiu
 * @help 
 * QJ_RedirectFileName.js
 *=============================================================================
 *使用说明
 *=============================================================================
 *1.此插件会记录指定文件内文件的层次结构与文件名，在读取文件时，若记录中有文件名，则使用指定的文件名。
 *  此插件可用于修复如下几个可能的bug：
 *  (1)开发语言环境不同，或者开发系统不同会导致字母的大小写有问题。
 *     最普通的情况为：在windows系统中读取文件时文件名不分区大小写，但移植到android时便无法读取，因
 *     为android区分大小写(安卓)。
 *  (2)文件名中若有%符号，则MV工程在安卓系统无法读取，此插件可顺带修复此问题。
 *  (3)此插件可使MV强制读取ogg音频文件。
 *
 *2.使用过程为：
 *  (1)首先，您需要将插件参数“模式”设置为“true-记忆数据”，然后运行一次游戏，游戏打开后会
 *     自动在data文件夹下生成"saveFilesName.json"文件，读取游戏的img，audio和movies三个文件的文件结构。
 *  (2)然后，您需要将插件参数“模式”设置为“false-运行数据”，这样游戏便能正常运行，插件自动启用对应功能。
 *
 *3.文字显示：
 *  打开插件参数“显示测试文字”后,会在读取文件时在屏幕中心显示两个文件名，左方的是系统读取的文件名,右方是修
 *  正后的真正的文件名。此功能只用于测试，在正式游戏时最好关闭。
 *
 *4.插件具体改写的函数有：
 *
 * audio修正时支持的函数以及文件路径:
 *      AudioManager.playBgm --- audio/bgm/
 *      AudioManager.playBgs --- audio/bgs/
 *      AudioManager.playMe  --- audio/me/
 *      AudioManager.playSe  --- audio/se/
 *      AudioManager.createBuffer
 *
 * img修正时支持的函数以及文件路径:
 *      ImageManager.loadBitmap     --- img/
 *      ImageManager.reserveBitmap  --- img/      (MZ无此项)
 *
 * movies修正时支持的函数以及文件路径：
 *      Graphics.playVideo  --- movies/        (MV)
 *      Video.play          --- movies/        (MZ)
 *      视频文件均直接从此处入手改变，这样就能兼容用插件播放视频时的子文件夹功能。
 *
 *5.最好将此插件放在所有插件的最下面,以保证插件正常运行。
 *
 *6.是否简化储存的数据：
 *  不简化的话，文件数据会变大，玩家可以打开对应文件内容查看文件结构。
 *
 *7.特殊编码功能：
 *  当您使用MV，且插件版本是1.6.2（在plugin/rmmz_core.js的前几行有写）时，若您的
 *  游戏目录中有名字含有%符号的文件时，在安卓端就不可正常读取了。
 *  在此情况下您可以打开（设置为true）此插件参数以修复此问题。
 *  非此等情况请不要打开此参数，否则反而可能造成问题。
 *  这个问题是mv的js文件从1.6.1升级到1.6.2时的bug。
 *
 *=============================================================================
 *使用协议
 *=============================================================================
 *MIT协议
 *此插件可被您免费用于商业或非商业游戏。
 *
 *具体使用条款为：
 *https://qiujiu-9.github.io/?file=001-Terms_Of_Use/1-Chinese
 *
 *=============================================================================
 *更新日志
 *=============================================================================
 *23-9-6 V1.0.2
 *  重写“特殊编码功能”，修复bug。
 *23-5-17 V1.0.1
 *  修复部分调用错误
 *23-4-20 V1.0.0发布于Project1
 *=============================================================================
 *
 *=============================================================================
 *
 * @param runOrTest
 * @type boolean
 * @text 模式
 * @desc 模式
 * @on true-记忆数据
 * @off false-运行游戏
 * @default true
 *
 * @param saveFileName
 * @type text
 * @text 储存文件名
 * @desc 储存文件名
 * @default SaveFilesName.json
 *
 * @param simpleFormat
 * @type boolean
 * @text 是否简化储存的数据
 * @desc 是否简化储存的数据
 * @default true
 *
 * @param showTestText
 * @type boolean
 * @text 显示测试文本
 * @desc 显示测试文本
 * @default false
 *
 * @param forceReadOgg
 * @type boolean
 * @text 强制读取ogg
 * @desc 在移动设备上RMMV会读取m4a后缀的音频文件,打开此开关后能使RMMV在手机上也读取ogg.
 * @default false
 *
 * @param special1
 * @type boolean
 * @text 特殊编码功能
 * @desc 请查看插件说明。
 * @default false
 *
 *
 * 
 */
//=============================================================================
//
//=============================================================================
(($ = {})=>{
//=============================================================================
//
//=============================================================================
const pluginName = "QJ_RedirectFileName";
const parameters = PluginManager.parameters(pluginName);
const isMZ = Utils.RPGMAKER_NAME === "MZ";
const runOrTest = parameters["runOrTest"] === "true";
const showTestText = parameters["showTestText"] === "true";
const forceReadOgg = parameters["forceReadOgg"] === "true";
const simpleFormat = parameters["simpleFormat"] === "true";
const dataFileURL = parameters["saveFileName"];
const special1 = parameters["special1"] === "true";
//=============================================================================
//
//=============================================================================
let tarDrawBitmap;
//=============================================================================
//
//=============================================================================
if (runOrTest) {
    let saveFiles = {audio:{},img:{},movies:{}};
    let fs = require('fs');
    loadAndFindFile = function(path,tarObject) {
        let files = fs.readdirSync(path),name;
        files.forEach((content,index)=>{
            if (fs.statSync(path+content).isFile()) {
                if ([".png",".png_",".rpgmvp",".ogg",".ogg_",".rpgmvo",".m4a",".rpgmvm"].includes(content.substr(content.indexOf('.')))) {
                    name = content.substr(0,content.indexOf('.'));
                    tarObject[name.toLowerCase()] = name;
                }
            } else {
                tarObject[content] = {};
                loadAndFindFile(path+content+"/",tarObject[content]);
            }
        });
    };
    loadAndFindFile('./audio/',saveFiles.audio);
    loadAndFindFile('./img/',saveFiles.img);
    loadAndFindFile('./movies/',saveFiles.movies);
    fs.writeFile('./data/'+dataFileURL,simpleFormat?JSON.stringify(saveFiles):JSON.stringify(saveFiles,null,"\t"),()=>{});
    alert("记忆文件结构成功！请关闭游戏窗口,然后将插件QJ_RedirectFileName的插件参数中的“模式”改为false,以便正常运行游戏.");
    if (isMZ) {
        SceneManager.exit();
    } else {
        window.close();
    }
} else {
    window['$dataSaveFiles'] = {};
    DataManager.loadDataFile("$dataSaveFiles",dataFileURL);
    if (isMZ) {
        $.DataManager_checkError = DataManager.checkError;
        DataManager.checkError = function() {
            if (this._errors&&this._errors.length>0) {
                let error = this._errors[0];
                throw new Error('无法读取文件' + error.url+'，请查看插件QJ_RedirectFileName的使用说明。');
            } else {
                $.DataManager_checkError.apply(this,arguments);
            }
        };
    } else {
        $.DataManager_checkError = DataManager.checkError;
        DataManager.checkError = function() {
            if (DataManager._errorUrl===dataFileURL) {
                throw new Error('无法读取文件' + DataManager._errorUrl+'，请查看插件QJ_RedirectFileName的使用说明。');
            } else {
                $.DataManager_checkError.call(this);
            }
        };
    }
}
//=============================================================================
//
//=============================================================================
if (isMZ) {
    //nothing
} else {
    if (forceReadOgg) {
        AudioManager.audioFileExt = function() {
            return '.ogg';
        };
    }
}
//=============================================================================
//
//=============================================================================
DataManager.repairFileNameSARFN = function(folder,filename) {
    let tarLsit = $dataSaveFiles;
    let lowerFilename = filename.toLowerCase();
    for (let i=0,il=folder.length;i<il;i++) {
        if (tarLsit) tarLsit = tarLsit[folder[i]];
        else return filename;
    }
    return (tarLsit&&tarLsit[lowerFilename])?tarLsit[lowerFilename]:filename;
};
//=============================================================================
//
//=============================================================================
if (isMZ) {
    $.ImageManager_loadBitmap = ImageManager.loadBitmap;
    ImageManager.loadBitmap = function(folder, filename) {
        if (filename) {
            let oldName = filename;
            filename = DataManager.repairFileNameSARFN(folder.split("/").filter((name)=>!!name), filename);
            if (showTestText && tarDrawBitmap) tarDrawBitmap.reDraw(filename+"  "+oldName);
        }
        return $.ImageManager_loadBitmap.call(this,folder, filename);
    };
} else {
    $.ImageManager_loadBitmap = ImageManager.loadBitmap;
    ImageManager.loadBitmap = function(folder, filename, hue, smooth) {
        if (filename) {
            let oldName = filename;
            filename = DataManager.repairFileNameSARFN(folder.split("/").filter((name)=>!!name), filename);
            if (showTestText && tarDrawBitmap) tarDrawBitmap.reDraw(filename+"  "+oldName);
        }
        return $.ImageManager_loadBitmap.call(this,folder,filename,hue,smooth);
    };
    $.ImageManager_reserveBitmap = ImageManager.reserveBitmap;
    ImageManager.reserveBitmap = function(folder, filename, hue, smooth, reservationId) {
        if (filename) filename = DataManager.repairFileNameSARFN(folder.split("/").filter((name)=>!!name), filename);
        return $.ImageManager_reserveBitmap.call(this,folder, filename, hue, smooth, reservationId);
    };
}
//=============================================================================
//
//=============================================================================
if (special1) {
    if (isMZ) {
        //nothing
    } else {
        $.ImageManager_loadNormalBitmap = ImageManager.loadNormalBitmap;
        ImageManager.loadNormalBitmap = function(path, hue) {
            return $.ImageManager_loadNormalBitmap.call(this,encodeURI(path),hue);
        };
    }
}
//=============================================================================
//
//=============================================================================
$.AudioManager_playBgm = AudioManager.playBgm;
AudioManager.playBgm = function(bgm, pos) {
    if (bgm && bgm.name) bgm.name = DataManager.repairFileNameSARFN(["audio","bgm"],bgm.name);
    $.AudioManager_playBgm.call(this,bgm, pos);
};
//=============================================================================
//
//=============================================================================
$.AudioManager_playBgs = AudioManager.playBgs;
AudioManager.playBgs = function(bgs, pos) {
    if (bgs && bgs.name) bgs.name = DataManager.repairFileNameSARFN(["audio","bgs"],bgs.name);
    $.AudioManager_playBgs.call(this,bgs, pos);
};
//=============================================================================
//
//=============================================================================
$.AudioManager_playMe = AudioManager.playMe;
AudioManager.playMe = function(me) {
    if (me && me.name) me.name = DataManager.repairFileNameSARFN(["audio","me"],me.name);
    $.AudioManager_playMe.call(this,me);
};
//=============================================================================
//
//=============================================================================
$.AudioManager_playSe = AudioManager.playSe;
AudioManager.playSe = function(se) {
    if (se && se.name) se.name = DataManager.repairFileNameSARFN(["audio","se"],se.name);
    $.AudioManager_playSe.call(this,se);
};
//=============================================================================
//
//=============================================================================
$.AudioManager_createBuffer = AudioManager.createBuffer;
AudioManager.createBuffer = function(folder, name) {
    if (name) {
        let oldName = name;
        name = DataManager.repairFileNameSARFN(["audio",folder],name);
        if (showTestText && tarDrawBitmap) tarDrawBitmap.reDraw(name+"  "+oldName);
    }
    return $.AudioManager_createBuffer.call(this,folder,name);
};
//=============================================================================
//
//=============================================================================
DataManager.dealVideoSrcSARFN = function(src) {
    if (src && src.length>0) {
        let oldSrc = src;
        let partList = src.split("/");
        let fileName = partList[partList.length-1];
        let folderList = [];
        let realFolderList = [];
        let nameAndExt;
        for (let i=0,il=partList.length-1;i<il;i++) {
            folderList.push(partList[i]);
            realFolderList.push(partList[i]);
        }
        if (realFolderList[0]!=="movies") {
            realFolderList.unshift("movies");
        }
        if (fileName) {
            if (fileName.includes(".")) {
                nameAndExt = fileName.split(".");
                nameAndExt[0] = DataManager.repairFileNameSARFN(realFolderList,nameAndExt[0]);
                if (folderList.length!==0) {
                    src = folderList.join("/")+"/"+nameAndExt[0]+"."+nameAndExt[1];
                } else {
                    src = nameAndExt[0]+"."+nameAndExt[1];
                }
            } else {
                nameAndExt = DataManager.repairFileNameSARFN(realFolderList,fileName);
                if (folderList.length!==0) {
                    src = folderList.join("/")+"/"+nameAndExt;
                } else {
                    src = nameAndExt;
                }
            }
        } else {
            return src;
        }
        if (showTestText && tarDrawBitmap) tarDrawBitmap.reDraw(src+"  "+oldSrc);
    }
    return src;
};
//=============================================================================
//
//=============================================================================
if (isMZ) {
    $.Video_play = Video.play;
    Video.play = function(src) {
        src = DataManager.dealVideoSrcSARFN(src);
        $.Video_play.call(this,src);
    };
} else {
    $.Graphics_playVideo = Graphics.playVideo;
    Graphics.playVideo = function(src) {
        src = DataManager.dealVideoSrcSARFN(src);
        $.Graphics_playVideo.call(this,src);
    };
}
//=============================================================================
//
//=============================================================================
if (showTestText) {
    $.Spriteset_Base_createUpperLayer = Spriteset_Base.prototype.createUpperLayer;
    Spriteset_Base.prototype.createUpperLayer = function() {
        $.Spriteset_Base_createUpperLayer.call(this);
        this.createDrawBitmapSARFN();
    };
    Spriteset_Base.prototype.createDrawBitmapSARFN = function() {
        tarDrawBitmap = new Bitmap(Graphics.width,Graphics.height); 
        tarDrawBitmap.reDraw = function(text) {
            this.clear();
            this.fontSize = 24;
            this.drawText(text,0,0,Graphics.width,Graphics.height,"center");
        }
        this.addChild(this._drawSpriteSARFN = new Sprite(tarDrawBitmap));
    };
}
//=============================================================================
//与MoviePicture.js进行兼容
//=============================================================================
if (Game_Screen.prototype.setVideoPictureName) {
    $.Game_Screen_setVideoPictureName = Game_Screen.prototype.setVideoPictureName;
    Game_Screen.prototype.setVideoPictureName = function(movieName, useAlpha, useOuter) {
        movieName = DataManager.dealVideoSrcSARFN(movieName);
        $.Game_Screen_setVideoPictureName.call(this,movieName, useAlpha, useOuter);
    };
}
//=============================================================================
//
//=============================================================================
//=============================================================================
//
//=============================================================================
//=============================================================================
//
//=============================================================================
//=============================================================================
//
//=============================================================================
//=============================================================================
//
//=============================================================================
})();
//=============================================================================
//
//=============================================================================