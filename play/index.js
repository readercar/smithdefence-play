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
        application.settingsPath = 'src/settings.json?v=ffe142d6bfb9d180';
        const versions = {"85074353-923f-483b-8e16-aa5ac3d54ee9":"31f8d9cc9e7925ca","2e7fe6a8-d9a7-4b69-8e46-d3647bc34845":"14faa66e3939eeb8","5d2146b8-bbf3-466e-8c2a-808657451df9":"72b152e8e7b94823","2e8cab1a-6584-4ba4-9138-9e9f310c7a8c":"c877c909b09a694a","98c3ea81-8a59-4910-bdb2-118875679707":"fb4f1e77ea9e0bcc","ee9701c0-8ce6-4097-a070-c197bc1c7d29":"5d24445879314522","8a9c6ba7-a94a-4d50-858b-8efa42753e8a":"3846d515cf95f6cb","46517a47-080d-4a72-8d81-7b4bc5019280":"45411cf75d5badd6","63c3bd7f-59e0-44dd-ba37-d4d462901441":"6fd7b56d1f5fd229","3c1b2210-c416-490d-bbd7-506eca541678":"f18295ffebff89c7"};
        engine.assetManager.transformPipeline.append(function (task) {
          for (const item of task.input) {
            const v = versions[item.uuid] || (item.url.includes('assets/resources/config.json') ? 'e2414514499cdc67' : undefined);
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