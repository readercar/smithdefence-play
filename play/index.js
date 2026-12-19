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
        application.settingsPath = 'src/settings.json?v=0b60851bca538734';
        const versions = {"85074353-923f-483b-8e16-aa5ac3d54ee9":"b6a6fb310b284fad","2e7fe6a8-d9a7-4b69-8e46-d3647bc34845":"fff1e818a51ae780","5d2146b8-bbf3-466e-8c2a-808657451df9":"0b35b38c62540dd7","2e8cab1a-6584-4ba4-9138-9e9f310c7a8c":"42aaed7f4657a63d","98c3ea81-8a59-4910-bdb2-118875679707":"f8f792b350c363dd","ee9701c0-8ce6-4097-a070-c197bc1c7d29":"f775f3a2ee120140","8a9c6ba7-a94a-4d50-858b-8efa42753e8a":"4576283e9ef48bfd","46517a47-080d-4a72-8d81-7b4bc5019280":"30bbf8827c1eb06a"};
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