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
        application.settingsPath = 'src/settings.json?v=d0cffbe7702fa735';
        const versions = {"85074353-923f-483b-8e16-aa5ac3d54ee9":"61373af40b55c637","2e7fe6a8-d9a7-4b69-8e46-d3647bc34845":"8984578b57f2f7ff","5d2146b8-bbf3-466e-8c2a-808657451df9":"3ef6611286ea34a9","2e8cab1a-6584-4ba4-9138-9e9f310c7a8c":"a1051b27464018c2","98c3ea81-8a59-4910-bdb2-118875679707":"e0310bb73a1013b3","ee9701c0-8ce6-4097-a070-c197bc1c7d29":"272414579afd93b2","8a9c6ba7-a94a-4d50-858b-8efa42753e8a":"58786d4543a0dd0b","46517a47-080d-4a72-8d81-7b4bc5019280":"1b17cad67d2918e7","63c3bd7f-59e0-44dd-ba37-d4d462901441":"17533a70ed9ccbb2","3c1b2210-c416-490d-bbd7-506eca541678":"94c8eca233ff9f80"};
        engine.assetManager.transformPipeline.append(function (task) {
          for (const item of task.input) {
            const v = versions[item.uuid] || (item.url.includes('assets/resources/config.json') ? 'e9be6b5ad206b9bd' : undefined);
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