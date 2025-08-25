import createjs from "createjs-ts";

const AdobeAn = {};
(function (cjs, an) {
  cjs = createjs;
  an = AdobeAn;
  var p; // shortcut to reference prototypes
  var lib = {};
  var ss = {};
  var img = {};
  lib.ssMetadata = [{ name: "assets_atlas_P_1", frames: [[0, 0, 531, 112]] }];

  (lib.AnMovieClip = function () {
    this.actionFrames = [];
    this.ignorePause = false;
    this.gotoAndPlay = function (positionOrLabel) {
      cjs.MovieClip.prototype.gotoAndPlay.call(this, positionOrLabel);
    };
    this.play = function () {
      cjs.MovieClip.prototype.play.call(this);
    };
    this.gotoAndStop = function (positionOrLabel) {
      cjs.MovieClip.prototype.gotoAndStop.call(this, positionOrLabel);
    };
    this.stop = function () {
      cjs.MovieClip.prototype.stop.call(this);
    };
  }).prototype = p = new cjs.MovieClip();
  // symbols:

  (lib.Bitmap1 = function () {
    this.initialize(ss["assets_atlas_P_1"]);
    this.gotoAndStop(0);
  }).prototype = p = new cjs.Sprite();
  // helper functions:

  function mc_symbol_clone() {
    var clone = this._cloneProps(
      new this.constructor(
        this.mode,
        this.startPosition,
        this.loop,
        this.reversed
      )
    );
    clone.gotoAndStop(this.currentFrame);
    clone.paused = this.paused;
    clone.framerate = this.framerate;
    return clone;
  }

  function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
    var prototype = cjs.extend(symbol, cjs.MovieClip);
    prototype.clone = mc_symbol_clone;
    prototype.nominalBounds = nominalBounds;
    prototype.frameBounds = frameBounds;
    return prototype;
  }

  (lib.元件1 = function (mode, startPosition, loop, reversed) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // 图层_1
    this.instance = new lib.Bitmap1();

    this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

    this._renderFirstFrame();
  }).prototype = getMCSymbolPrototype(
    lib.元件1,
    new cjs.Rectangle(0, 0, 531, 112),
    null
  );

  (lib.mc = function (mode, startPosition, loop, reversed) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // 图层_1
    this.instance = new lib.元件1();
    this.instance.setTransform(265.3, 56.1, 1, 1, 0, 0, 0, 265.3, 56.1);

    this.timeline.addTween(
      cjs.Tween.get(this.instance)
        .to({ x: 1856.2 }, 119)
        .to({ x: 265.3 }, 120)
        .wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new cjs.MovieClip();
  p.nominalBounds = new cjs.Rectangle(0, 0, 2121.9, 112);

  // stage content:
  (lib.assets = function (mode, startPosition, loop, reversed) {
    if (loop == null) {
      loop = true;
    }
    if (reversed == null) {
      reversed = false;
    }
    var props = new Object();
    props.mode = mode;
    props.startPosition = startPosition;
    props.labels = {};
    props.loop = loop;
    props.reversed = reversed;
    cjs.MovieClip.apply(this, [props]);

    // createjs_logo_horizontal_gray_darker_svg
    this.shape = new cjs.Shape();
    this.shape.graphics
      .f("#3366FF")
      .s()
      .p(
        "AmdGGIAAhHIF3AAIAAhxIklAAIAAhHIElAAIAAhlIjDAAIAAAiIhLAAIAAnJIJmAAIAAG5IhLAAIAAgSIjDAAIAABlIEkAAIAABHIkkAAIAABxIF6AAIAABHgAAkglIDDAAIAAhoIjDAAgAjpglIDDAAIAAhoIjDAAgAAkjUIDDAAIAAhqIjDAAgAjpjUIDDAAIAAhqIjDAAg"
      );
    this.shape.setTransform(1137.875, 578.25);

    this.shape_1 = new cjs.Shape();
    this.shape_1.graphics
      .f("#3366FF")
      .s()
      .p(
        "AmrGzQBEiDAVh1QAUhzACicQACibgHhpIA7AiIIyAAIA4gxIBHBHIqxAAQAEFkgoCHQgmCGhQBqgABHDoIjRAAQgtAAgpAMIgigiIFJAAIAAh/IinAAIgfAeIgpgtIAWgQQAqhJAlhiIg4AAQgtAAgpALIgighIC4AAQAehXAHg4IBDAlQgPAIgpBiIEcAAIA1gtIBDBDImbAAQgiBWgsBdICnAAQAAhdgEgsIBXAlIgiAaIAABKIBlAAIA0gwIBIBHIjhAAIAAB/IC0AAIA1g0IBKBKIkzAAQAAB8ADA4Ig4AbQAEhPAAiAgAAhlRQgPghgzg8IAEgMQBGAXAXATQAWASgCAVQgCAVgLANQgLANgIAAQgHAAgMgXg"
      );
    this.shape_1.setTransform(1040.95, 578.25);

    this.shape_2 = new cjs.Shape();
    this.shape_2.graphics
      .f("#3366FF")
      .s()
      .p(
        "Aj4GtIAAlzQgxAxhaA0IgmhWQBpgxBIhOIAAhDIAwALQAXgWAwhaIjzAAIAAhHIERAAQAfhIAOg/IBSAdQAPAQgaADQgIAigZA1IGyAAIAABHInQAAQgtBlhTBtIAAG5gAiLGEIAAhHIDyAAIAAj4IjNAAIAAhGIDNAAIAAipIBIAAQAeAEgbATIAACSIC/AAIAABGIi/AAIAAD4ID4AAIAABHg"
      );
    this.shape_2.setTransform(944, 577.7);

    this.shape_3 = new cjs.Shape();
    this.shape_3.graphics
      .f("#3366FF")
      .s()
      .p(
        "AEfGEIAAglIo5AAIAAAlIhLAAIAAo5IDaAAIAAiHIkTAAIAAhHIM8AAIAABHIkhAAIAACHIDtAAIAAI5gAkaEXII5AAIAAisQgTAtgwAAIhqAAQhAAAAAhAIAAjGIhzAAQAIDOilB0Ig0hEQCOhWgHioIiPAAgAB9AzQAAAeAbAAIAtAAQAaAAALhEIA1AeIAAiZIiiAAgAhBi1IBzAAIAAiHIhzAAg"
      );
    this.shape_3.setTransform(849.5, 579.575);

    this.shape_4 = new cjs.Shape();
    this.shape_4.graphics
      .f("#3366FF")
      .s()
      .p(
        "AiRFhIADgPQBXAPAfAAQAfAAAAgaIAAk7IjgAAIghAhIg1gwQAigTArg2QArg2BHiEIiWAAQgwAAgqAMIghgiIEZAAQA4h4AEgmIBKAtQgeAXgsBaIE6AAIA0g1IBLBLInBAAQhSCbhPBhIDcAAQAAhxgDg0IBWApIgeAaIAABiICpAAIAwgxIBIBHIkhAAIAAFNQAEBAhWAiQgDgxh4gpgAmQFdQCwiDBaimIBLA9QgiAHhSBPQhXBSiDBTgAFKEoQgphKiiiIIAMgLQDVB/AZAjQAYAhAAAeQAAATgJARQgKARgHAAQgPAAgeg5g"
      );
    this.shape_4.setTransform(753.325, 578.25);

    this.timeline.addTween(
      cjs.Tween.get({})
        .to({
          state: [
            { t: this.shape_4 },
            { t: this.shape_3 },
            { t: this.shape_2 },
            { t: this.shape_1 },
            { t: this.shape },
          ],
        })
        .wait(1)
    );

    this._renderFirstFrame();
  }).prototype = p = new lib.AnMovieClip();
  p.nominalBounds = new cjs.Rectangle(
    1664,
    1065.2,
    -475.79999999999995,
    -429.70000000000005
  );
  // library properties:
  lib.properties = {
    id: "B60F414DB31D4947B19C3E30B57C6C28",
    width: 1920,
    height: 1080,
    fps: 60,
    color: "#FFFFFF",
    opacity: 1.0,
    manifest: [
      {
        src: "src/fla/fla1/images/assets_atlas_P_1.png",
        id: "assets_atlas_P_1",
      },
    ],
    preloads: [],
  };

  // bootstrap callback support:

  (lib.Stage = function (canvas) {
    createjs.Stage.call(this, canvas);
  }).prototype = p = new createjs.Stage();

  p.setAutoPlay = function (autoPlay) {
    this.tickEnabled = autoPlay;
  };
  p.play = function () {
    this.tickEnabled = true;
    this.getChildAt(0).gotoAndPlay(this.getTimelinePosition());
  };
  p.stop = function (ms) {
    if (ms) this.seek(ms);
    this.tickEnabled = false;
  };
  p.seek = function (ms) {
    this.tickEnabled = true;
    this.getChildAt(0).gotoAndStop((lib.properties.fps * ms) / 1000);
  };
  p.getDuration = function () {
    return (this.getChildAt(0).totalFrames / lib.properties.fps) * 1000;
  };

  p.getTimelinePosition = function () {
    return (this.getChildAt(0).currentFrame / lib.properties.fps) * 1000;
  };

  an.bootcompsLoaded = an.bootcompsLoaded || [];
  if (!an.bootstrapListeners) {
    an.bootstrapListeners = [];
  }

  an.bootstrapCallback = function (fnCallback) {
    an.bootstrapListeners.push(fnCallback);
    if (an.bootcompsLoaded.length > 0) {
      for (var i = 0; i < an.bootcompsLoaded.length; ++i) {
        fnCallback(an.bootcompsLoaded[i]);
      }
    }
  };

  an.compositions = an.compositions || {};
  an.compositions["B60F414DB31D4947B19C3E30B57C6C28"] = {
    getStage: function () {
      return exportRoot.stage;
    },
    getLibrary: function () {
      return lib;
    },
    getSpriteSheet: function () {
      return ss;
    },
    getImages: function () {
      return img;
    },
  };

  an.compositionLoaded = function (id) {
    an.bootcompsLoaded.push(id);
    for (var j = 0; j < an.bootstrapListeners.length; j++) {
      an.bootstrapListeners[j](id);
    }
  };

  an.getComposition = function (id) {
    return an.compositions[id];
  };

  an.makeResponsive = function (
    isResp,
    respDim,
    isScale,
    scaleType,
    domContainers
  ) {
    var lastW,
      lastH,
      lastS = 1;
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
    function resizeCanvas() {
      var w = lib.properties.width,
        h = lib.properties.height;
      var iw = window.innerWidth,
        ih = window.innerHeight;
      var pRatio = window.devicePixelRatio || 1,
        xRatio = iw / w,
        yRatio = ih / h,
        sRatio = 1;
      if (isResp) {
        if (
          (respDim == "width" && lastW == iw) ||
          (respDim == "height" && lastH == ih)
        ) {
          sRatio = lastS;
        } else if (!isScale) {
          if (iw < w || ih < h) sRatio = Math.min(xRatio, yRatio);
        } else if (scaleType == 1) {
          sRatio = Math.min(xRatio, yRatio);
        } else if (scaleType == 2) {
          sRatio = Math.max(xRatio, yRatio);
        }
      }
      domContainers[0].width = w * pRatio * sRatio;
      domContainers[0].height = h * pRatio * sRatio;
      domContainers.forEach(function (container) {
        container.style.width = w * sRatio + "px";
        container.style.height = h * sRatio + "px";
      });
      stage.scaleX = pRatio * sRatio;
      stage.scaleY = pRatio * sRatio;
      lastW = iw;
      lastH = ih;
      lastS = sRatio;
      stage.tickOnUpdate = false;
      stage.update();
      stage.tickOnUpdate = true;
    }
  };
  an.handleSoundStreamOnTick = function (event) {
    if (!event.paused) {
      var stageChild = stage.getChildAt(0);
      if (!stageChild.paused || stageChild.ignorePause) {
        stageChild.syncStreamSounds();
      }
    }
  };
  an.handleFilterCache = function (event) {
    if (!event.paused) {
      var target = event.target;
      if (target) {
        if (target.filterCacheList) {
          for (var index = 0; index < target.filterCacheList.length; index++) {
            var cacheInst = target.filterCacheList[index];
            if (
              cacheInst.startFrame <= target.currentFrame &&
              target.currentFrame <= cacheInst.endFrame
            ) {
              cacheInst.instance.cache(
                cacheInst.x,
                cacheInst.y,
                cacheInst.w,
                cacheInst.h
              );
            }
          }
        }
      }
    }
  };
})();
export default AdobeAn;
