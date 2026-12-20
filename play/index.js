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
        application.settingsPath = 'src/settings.json?v=562ba72d5532e719';
        const versions = {"85074353-923f-483b-8e16-aa5ac3d54ee9":"4747b9ee78c65406","2e7fe6a8-d9a7-4b69-8e46-d3647bc34845":"6e117d47ecd007bd","5d2146b8-bbf3-466e-8c2a-808657451df9":"ef397a75d51a182a","2e8cab1a-6584-4ba4-9138-9e9f310c7a8c":"4c8079fec1479d66","98c3ea81-8a59-4910-bdb2-118875679707":"3b5933e2f2250e79","ee9701c0-8ce6-4097-a070-c197bc1c7d29":"788161d182052610","8a9c6ba7-a94a-4d50-858b-8efa42753e8a":"51d0458c861fc5cd","46517a47-080d-4a72-8d81-7b4bc5019280":"8834be908ddbc263","a5a076eb-e796-461f-aa44-6df5a166f0c4":"daf82458955cc95c"};
        engine.assetManager.transformPipeline.append(function (task) {
          for (const item of task.input) {
            const v = versions[item.uuid] || (item.url.includes('assets/resources/config.json') ? '159078a4af8fca25' : undefined);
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