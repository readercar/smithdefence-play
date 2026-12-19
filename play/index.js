System.register(["./application.js"], function (_export, _context) {
  "use strict";

  var Application, canvas, $p, bcr, application;
  function topLevelImport(url) {
    return System["import"](url);
  }
  return {
    setters: [function (_applicationJs) {
      Application = _applicationJs.Application;
    }],
    execute: function () {
      canvas = document.getElementById('GameCanvas');
      $p = canvas.parentElement;
      bcr = $p.getBoundingClientRect();
      canvas.width = bcr.width;
      canvas.height = bcr.height;
      application = new Application();
      topLevelImport('cc').then(function (engine) {
        /* language-cache */
        application.settingsPath = 'src/settings.json?v=d2d3b5a1fb7c0773';
        const versions = {"85074353-923f-483b-8e16-aa5ac3d54ee9":"aa620a2fafe876f8","2e7fe6a8-d9a7-4b69-8e46-d3647bc34845":"606562f0b71dc700","5d2146b8-bbf3-466e-8c2a-808657451df9":"cf5690ba297b25aa","2e8cab1a-6584-4ba4-9138-9e9f310c7a8c":"0f7475d0b189429f","98c3ea81-8a59-4910-bdb2-118875679707":"d3558e46497634ca","ee9701c0-8ce6-4097-a070-c197bc1c7d29":"930b0af7c044e396","8a9c6ba7-a94a-4d50-858b-8efa42753e8a":"45ae80b0e4b34c91","46517a47-080d-4a72-8d81-7b4bc5019280":"16462c5d70a7add9"};
        engine.assetManager.transformPipeline.append(function (task) {
          for (const item of task.input) {
            const v = versions[item.uuid];
            if (v && !item.isNative && !item.url.includes('?')) item.url += '?v=' + v;
          }
          task.output = task.input;
        });
        /* end-language-cache */return application.init(engine);
      }).then(function () {
        return application.start();
      })["catch"](function (err) {
        console.error(err);
      });
    }
  };
});