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
        application.settingsPath = 'src/settings.json?v=dbb0bf1f2062141b';
        const versions = {"85074353-923f-483b-8e16-aa5ac3d54ee9":"14e430836938e7d3","2e7fe6a8-d9a7-4b69-8e46-d3647bc34845":"007e047c085e2211","5d2146b8-bbf3-466e-8c2a-808657451df9":"6a0bfcf189e4ba97","2e8cab1a-6584-4ba4-9138-9e9f310c7a8c":"f056280ac2a46be4","98c3ea81-8a59-4910-bdb2-118875679707":"0fb2b6c943ea8f1a","ee9701c0-8ce6-4097-a070-c197bc1c7d29":"2129e20ca6a24f7a","8a9c6ba7-a94a-4d50-858b-8efa42753e8a":"b79553aabaec2cf0","46517a47-080d-4a72-8d81-7b4bc5019280":"d3345b863def636b","a5a076eb-e796-461f-aa44-6df5a166f0c4":"daf82458955cc95c"};
        engine.assetManager.transformPipeline.append(function (task) {
          for (const item of task.input) {
            const v = versions[item.uuid] || (item.url.includes('assets/resources/config.json') ? '9a1024d823a6584d' : undefined);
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