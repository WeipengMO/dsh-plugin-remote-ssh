/* Remote SSH — DSH settings.section client module, built by scripts/build-client.mjs. */
window.__ModuleLoader__.load({
  id: 'dsh-plugin-remote-ssh',
  factory: (require) => {
    const module = { exports: {} };
    const exports = module.exports;
    const React = require('react');
    const h = React.createElement;
    const { useEffect, useState, useCallback } = React;
    const CSS = "/* DSH Remote SSH — deliberately sized for the narrow Settings section.\n   A self-contained light palette avoids mismatched DSH host theme variables.\n   Every rule is namespaced to prevent style leakage into the client. */\n.rss-settings-container {\n  --rss-bg:#ffffff;\n  --rss-subtle:#f8f9fb;\n  --rss-hover:#f3f6fa;\n  --rss-text:#222832;\n  --rss-secondary:#606b7a;\n  --rss-muted:#7c8796;\n  --rss-line:#e5e8ec;\n  --rss-accent:#3268d7;\n  --rss-tint:#edf3ff;\n  --rss-tint-border:#c9d9ff;\n  --rss-green:#17774a;\n  --rss-red:#b52e38;\n  width:100%;min-width:0;container:remote-ssh-settings / inline-size;\n  color:var(--rss-text);\n}\n.rss-settings-container,.rss-settings-container *{box-sizing:border-box}\n.rss-settings-container button,.rss-settings-container input,.rss-settings-container select{font-family:inherit}\n.rss-settings-container button{cursor:pointer}\n.rss-settings-container button:disabled{cursor:not-allowed;opacity:.45}\n.rss-settings-container :is(button,input,select,summary):focus-visible{outline:2px solid var(--rss-accent);outline-offset:2px}\n.rss-app{width:100%;min-width:0;display:flex;flex-direction:column;gap:0;background:var(--rss-bg);color:var(--rss-text);font-family:inherit;font-size:13px;line-height:1.5}\n.rss-topbar{display:flex;align-items:center;justify-content:space-between;min-height:56px;padding:7px 0 16px;gap:12px}\n.rss-topbar-title{min-width:0}\n.rss-topbar-title h2{font-size:17px;line-height:1.3;letter-spacing:-.3px;color:var(--rss-text);font-weight:700;margin:0 0 4px}\n.rss-topbar-title p{margin:0;color:var(--rss-secondary);font-size:12px;line-height:1.5}\n.rss-app .rss-btn,.rss-settings-container .rss-modal .rss-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:0 12px;min-height:32px;border:1px solid #d7dce3;border-radius:7px;background:var(--rss-bg)!important;color:var(--rss-text)!important;font-size:12px!important;font-weight:550;white-space:nowrap;box-shadow:none!important;transition:background .15s,border-color .15s}\n.rss-app .rss-btn:hover:not(:disabled),.rss-settings-container .rss-modal .rss-btn:hover:not(:disabled){background:var(--rss-hover)!important;border-color:#bdc6d2}\n.rss-app .rss-btn.rss-small,.rss-settings-container .rss-modal .rss-btn.rss-small{padding:0;width:32px;height:32px;min-height:32px;flex:none}\n.rss-app .rss-btn.rss-primary,.rss-settings-container .rss-modal .rss-btn.rss-primary{background:var(--rss-accent)!important;border-color:var(--rss-accent);color:#fff!important}\n.rss-app .rss-btn.rss-primary:hover:not(:disabled),.rss-settings-container .rss-modal .rss-btn.rss-primary:hover:not(:disabled){background:#2356bb!important}\n.rss-app .rss-btn.rss-refresh{border-color:transparent;color:var(--rss-muted)!important}\n.rss-hosts{padding:4px 0 13px;border-bottom:1px solid var(--rss-line);min-width:0}\n.rss-section-title{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:9px}\n.rss-section-title-copy{display:flex;align-items:baseline;gap:9px;min-width:0}\n.rss-section-title-copy strong{font-weight:660;font-size:13px;color:var(--rss-text)}\n.rss-section-title-copy span{font-size:11px;color:var(--rss-muted)}\n.rss-app .rss-btn.rss-add-host{border-color:#d5e1f7;color:var(--rss-accent)!important;min-height:30px}\n.rss-host-list{max-height:163px;overflow:auto;display:flex;flex-direction:column;gap:4px;min-width:0}\n.rss-app .rss-host{width:100%;display:flex;align-items:center;text-align:left;gap:10px;padding:9px 11px;border:1px solid var(--rss-line);border-radius:9px;background:var(--rss-bg)!important;color:var(--rss-text)!important;min-height:57px;min-width:0}\n.rss-app .rss-host:hover{background:var(--rss-hover)!important}\n.rss-app .rss-host.rss-selected{background:var(--rss-tint)!important;border-color:var(--rss-tint-border)}\n.rss-host-icon{display:grid;place-items:center;width:30px;height:30px;border-radius:7px;border:1px solid var(--rss-line);background:#fff;flex:none;color:#67778d}\n.rss-selected .rss-host-icon{color:var(--rss-accent);border-color:var(--rss-tint-border)}\n.rss-host-text{display:flex;flex-direction:column;gap:1px;min-width:0;flex:1}\n.rss-host-text strong{font-size:12px;font-weight:650;color:var(--rss-text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.rss-host-text small{font-size:11px;color:var(--rss-secondary);font-family:ui-monospace,Consolas,monospace;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.rss-dot{width:7px;height:7px;border-radius:50%;background:#a9b0bb;flex:none;display:inline-block}\n.rss-dot-green{background:var(--rss-green)}\n.rss-search{display:flex;align-items:center;gap:8px;padding:0 10px;margin-bottom:8px;height:34px;border:1px solid var(--rss-line);border-radius:7px;color:var(--rss-muted)}\n.rss-search input{width:100%;min-width:0;background:transparent;border:0;outline:none;color:var(--rss-text);font-size:12px}\n.rss-empty-side{font-size:12px;color:var(--rss-muted);padding:12px 3px;margin:0}\n.rss-empty-hosts{display:flex;gap:12px;align-items:center;padding:16px;border:1px dashed #d8dee7;border-radius:9px;background:var(--rss-subtle)}\n.rss-empty-hosts strong{display:block;font-size:12px;font-weight:650}\n.rss-empty-hosts p{margin:2px 0 0;color:var(--rss-secondary);font-size:11px}\n.rss-empty-icon{width:37px;height:37px;display:grid;place-items:center;flex:none;color:#7193cb;background:#f2f6fd;border-radius:9px}\n.rss-disclosure{border-top:1px solid var(--rss-line);margin-top:12px;padding-top:6px}\n.rss-disclosure summary{display:flex;align-items:center;justify-content:space-between;gap:10px;list-style:none;cursor:pointer;color:var(--rss-secondary);font-size:11.5px;padding:5px 3px}\n.rss-disclosure summary::-webkit-details-marker{display:none}\n.rss-disclosure[open] summary svg{transform:rotate(90deg)}\n.rss-alias-grid{padding:5px 0;display:flex;flex-wrap:wrap;gap:6px}\n.rss-alias-grid button{display:flex;align-items:center;gap:5px;background:var(--rss-bg)!important;border:1px solid var(--rss-line);border-radius:6px;padding:5px 9px;color:var(--rss-text)!important;font-size:11px}\n.rss-alias-grid button:hover{background:var(--rss-hover)!important}\n.rss-main{display:flex;flex-direction:column;gap:0;min-width:0;padding:17px 0 0}\n.rss-connection-head{display:flex;align-items:center;justify-content:space-between;gap:12px;min-width:0}\n.rss-connection-title{display:flex;align-items:center;gap:9px;min-width:0;flex-wrap:wrap}\n.rss-connection-title h3{margin:0;min-width:0;max-width:250px;white-space:nowrap;text-overflow:ellipsis;overflow:hidden;font-size:15px;line-height:1.35;color:var(--rss-text);font-weight:680}\n.rss-status{display:flex;align-items:center;gap:6px;border-radius:5px;border:1px solid var(--rss-line);padding:2px 7px;color:var(--rss-secondary);font-size:10px;white-space:nowrap}\n.rss-status.rss-online{color:var(--rss-green);border-color:#cde9d9;background:#f3fcf6}\n.rss-status.rss-failed{color:var(--rss-red);border-color:#f5d4d8;background:#fff7f7}\n.rss-connection-actions{display:flex;align-items:center;gap:6px;flex:none}\n.rss-connection-actions .rss-delete:hover{color:var(--rss-red)!important}\n.rss-host-address{margin:6px 0 15px;font:11px/1.5 ui-monospace,Consolas,monospace;color:var(--rss-secondary);word-break:break-all}\n.rss-tabs{display:flex;align-items:center;gap:22px;border-bottom:1px solid var(--rss-line);min-width:0}\n.rss-app .rss-tab{display:inline-flex;align-items:center;gap:6px;padding:0 2px;height:38px;white-space:nowrap;border:0;border-bottom:2px solid transparent;background:transparent!important;color:var(--rss-secondary)!important;font-size:12px!important;font-weight:500}\n.rss-app .rss-tab.rss-tab-active{color:var(--rss-accent)!important;border-bottom-color:var(--rss-accent);font-weight:650}\n.rss-app .rss-tab:hover{color:var(--rss-text)!important}.rss-files-tab,.rss-info-tab{display:flex;flex-direction:column;gap:10px;padding:13px 0 8px;min-width:0}\n.rss-pathbar{display:flex;align-items:center;gap:6px;min-width:0}\n.rss-path-form{display:flex;align-items:center;flex:1;min-width:0;height:32px;border:1px solid #d7dce3;border-radius:7px;background:#fff}\n.rss-path-form input{border:0;background:transparent;min-width:0;width:100%;height:100%;outline:none;padding:0 10px;color:var(--rss-text);font:11px ui-monospace,Consolas,monospace}\n.rss-path-form button{display:grid;place-items:center;height:29px;width:30px;flex:none;border:0;background:transparent!important;color:var(--rss-secondary)!important}\n.rss-path-form button:hover{color:var(--rss-accent)!important}\n.rss-filelist{border:1px solid var(--rss-line);border-radius:8px;background:#fff;min-height:143px;max-height:220px;overflow:auto}\n.rss-filelist-heading{display:flex;justify-content:space-between;gap:10px;border-bottom:1px solid var(--rss-line);padding:7px 10px;font-size:10.5px;color:var(--rss-secondary)}\n.rss-filelist-heading span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.rss-filelist-heading span:last-child{flex:none}\n.rss-app .rss-file-row{display:flex;align-items:center;gap:9px;width:100%;height:33px;padding:0 11px;text-align:left;border:0;border-bottom:1px solid #f1f2f4;background:#fff!important;color:var(--rss-text)!important;font-size:11.5px!important}\n.rss-app .rss-file-row svg:first-child{color:#668dc7;flex:none}\n.rss-app .rss-file-row svg:last-child{color:var(--rss-muted)}\n.rss-app .rss-file-row span{min-width:0;flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}\n.rss-app .rss-file-row:hover:not(:disabled){background:var(--rss-hover)!important}\n.rss-app .rss-file-row:disabled{opacity:1;color:var(--rss-secondary)!important}\n.rss-app .rss-file-row:disabled svg:first-child{color:#a4afbb}\n.rss-folder-intro{display:flex;flex-direction:column;justify-content:center;align-items:center;min-height:143px;gap:5px;text-align:center;padding:13px}\n.rss-folder-intro .rss-empty-icon{width:33px;height:33px;margin-bottom:1px}\n.rss-folder-intro strong{font-size:12px;font-weight:650}\n.rss-folder-intro p{margin:0 0 3px;font-size:11px;color:var(--rss-secondary);line-height:1.5}\n.rss-folder-intro .rss-btn{min-height:28px}\n.rss-loading{padding:32px 12px;text-align:center;color:var(--rss-muted);font-size:12px}\n.rss-workspace-actions{display:flex;align-items:center;justify-content:space-between;gap:12px;background:var(--rss-subtle);border:1px solid var(--rss-line);border-radius:9px;padding:11px 13px}\n.rss-workspace-actions>div{min-width:0;flex:1}\n.rss-workspace-actions strong{font-size:12px;font-weight:650}\n.rss-workspace-actions p{margin:3px 0 0;color:var(--rss-secondary);font-size:11px;line-height:1.5}\n.rss-hint{font-size:11px;color:var(--rss-secondary);margin:0;line-height:1.6}\n.rss-truncated{padding:6px 10px}\n.rss-info-row{display:flex;align-items:flex-start;justify-content:space-between;gap:14px;padding:8px 1px;border-bottom:1px solid var(--rss-line)}\n.rss-info-row span{color:var(--rss-secondary);font-size:11px;flex:none}\n.rss-info-row code{font-size:11px;text-align:right;max-width:68%;overflow-wrap:anywhere;color:var(--rss-text)}\n.rss-recent-wrap{margin-bottom:8px}\n.rss-app .rss-recent{display:flex;align-items:center;gap:9px;padding:6px 7px;width:100%;text-align:left;border:0;border-radius:5px;background:transparent!important;color:var(--rss-secondary)!important;font-size:11px}\n.rss-recent span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.rss-recent:hover{background:var(--rss-hover)!important}\n.rss-feedback{padding:4px 0 12px}\n.rss-notice{display:flex;align-items:flex-start;gap:8px;min-width:0;border:1px solid;border-radius:7px;padding:8px 9px;font-size:11.5px;line-height:1.5;overflow-wrap:anywhere}\n.rss-notice>span{flex:1;min-width:0}\n.rss-notice>button{border:0;background:transparent!important;color:inherit!important;font-size:17px;line-height:1;flex:none}\n.rss-notice.rss-error{color:var(--rss-red);background:#fff5f5;border-color:#f1cdcd}\n.rss-notice.rss-success{color:var(--rss-green);background:#f0faf4;border-color:#cde9d9}\n.rss-notice.rss-warn{color:#885c1e;background:#fff9ec;border-color:#e6d5ae}\n/* Modal lives next to .rss-app under .rss-settings-container; do not inherit variables from .rss-app. */\n.rss-modal-backdrop{position:fixed;inset:0;z-index:180;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(28,37,50,.34)}\n.rss-modal{width:min(440px,100%);max-height:min(88vh,720px);overflow:auto;border:1px solid var(--rss-line);border-radius:13px;background:var(--rss-bg);padding:22px;color:var(--rss-text);box-shadow:0 16px 56px rgba(25,40,60,.19)}\n.rss-modal-top{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:15px}\n.rss-modal h2{font-size:16px;line-height:1.35;font-weight:680;color:var(--rss-text);margin:0 0 4px}\n.rss-modal p{font-size:11px;line-height:1.6;color:var(--rss-secondary);margin:0}\n.rss-field{display:flex;flex-direction:column;gap:5px;font-size:11.5px;font-weight:600;color:var(--rss-text);margin-bottom:12px}\n.rss-field input{height:34px;min-width:0;background:#fff;color:var(--rss-text);padding:0 9px;border:1px solid #d7dce3;border-radius:7px;font-size:12px;font-weight:400}\n.rss-field input:focus{outline:2px solid #cbd9fb;outline-offset:1px}\n.rss-form-columns{display:grid;grid-template-columns:minmax(0,1fr) 110px;gap:10px}.rss-checkbox-line{display:flex;align-items:center;gap:7px;color:var(--rss-secondary);font-size:11px}.rss-checkbox-line input{accent-color:var(--rss-accent)}\n.rss-checkbox-line{margin:10px 0}\n.rss-modal-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:18px}\n.rss-fingerprint{border:1px solid var(--rss-line);background:var(--rss-subtle);border-radius:7px;padding:11px;margin:12px 0;display:flex;flex-direction:column;gap:6px}\n.rss-fingerprint span{font-size:10px;color:var(--rss-secondary)}\n.rss-fingerprint code{font-size:11px;color:var(--rss-text);word-break:break-all;user-select:all}\n.rss-trust-dialog .rss-warn{margin:12px 0}\n@container remote-ssh-settings (max-width:440px){\n  .rss-connection-head{align-items:flex-start;flex-direction:column;gap:9px}\n  .rss-connection-actions{align-self:flex-start}\n  .rss-host-address{margin-top:8px}\n  .rss-workspace-actions{align-items:flex-start;flex-wrap:wrap}\n  .rss-tabs{gap:13px}\n  .rss-tab{font-size:11px!important}\n  .rss-section-title-copy{gap:6px}\n}\n@media (prefers-color-scheme:dark){\n  .rss-settings-container{\n    --rss-bg:#20242b;--rss-subtle:#282d35;--rss-hover:#323944;\n    --rss-text:#e9edf2;--rss-secondary:#b0bac7;--rss-muted:#96a1ae;\n    --rss-line:#424a55;--rss-accent:#82a9ff;--rss-tint:#283b5b;--rss-tint-border:#476aa3;\n    --rss-green:#72d8a4;--rss-red:#ff9ca2;\n  }.rss-host-icon,.rss-app .rss-host,.rss-app .rss-file-row,.rss-filelist,.rss-path-form,.rss-field input,.rss-alias-grid button{background:var(--rss-bg)!important;color:var(--rss-text)!important}\n  .rss-status.rss-online{color:var(--rss-green);background:#1a372c;border-color:#365e4c}\n  .rss-status.rss-failed{color:var(--rss-red);background:#3a282d;border-color:#75404b}\n  .rss-notice.rss-error{color:var(--rss-red);background:#3a282d;border-color:#75404b}\n  .rss-notice.rss-success{color:var(--rss-green);background:#1a372c;border-color:#365e4c}\n  .rss-notice.rss-warn{color:#f2ca89;background:#3c3429;border-color:#69553a}\n  .rss-app .rss-file-row{border-bottom-color:var(--rss-line)}\n  .rss-empty-icon{background:#293f5d;color:#a4c1f1}\n  .rss-app .rss-btn,.rss-settings-container .rss-modal .rss-btn{background:var(--rss-subtle)!important;color:var(--rss-text)!important;border-color:var(--rss-line)}\n  .rss-app .rss-btn.rss-primary,.rss-settings-container .rss-modal .rss-btn.rss-primary{background:#386ccf!important;color:#fff!important}\n  .rss-app .rss-btn.rss-add-host{color:var(--rss-accent)!important}\n}\n\n/* v1.0.4: inherited OpenSSH config is displayed without persisting overrides. */\n.rss-alias-picker select{width:100%;height:34px;border:1px solid var(--rss-line,#d9dfe8);border-radius:7px;padding:0 9px;background:var(--rss-surface,#fff);color:inherit;font:inherit}\n.rss-modal .rss-config-warning{font-size:12px;color:#ae4e15;line-height:1.6;overflow-wrap:anywhere;margin:6px 0}\n.rss-config-warning code{display:block;color:inherit;font-size:11px}\n\n\n@media(prefers-color-scheme:dark){\n  .rss-alias-picker select{background:var(--rss-bg);border-color:var(--rss-line);color:var(--rss-text)}\n  .rss-modal .rss-config-warning{color:#ffc17b}\n}\n\n/* Form fields use the same box model and align at small Settings widths. */\n.rss-modal,.rss-modal *{box-sizing:border-box}\n.rss-modal .rss-field{min-width:0}\n.rss-modal .rss-field input,.rss-modal .rss-field select{width:100%;min-width:0;height:35px;border:1px solid var(--rss-line);border-radius:7px;padding:0 10px;font:inherit;font-size:12px;background:var(--rss-bg);color:var(--rss-text)}\n.rss-modal .rss-field input:focus,.rss-modal .rss-field select:focus{outline:2px solid var(--rss-tint-border);outline-offset:0}\n.rss-modal .rss-field span{display:block;margin-bottom:0}\n.rss-modal .rss-form-columns{display:grid;grid-template-columns:minmax(0,1fr) minmax(90px,110px);gap:12px}\n.rss-modal .rss-form-columns .rss-field{margin-bottom:12px}\n@media(max-width:480px){.rss-modal{padding:16px}.rss-modal .rss-form-columns{grid-template-columns:minmax(0,1fr) minmax(80px,92px);gap:8px}}\n\n\n/* Native DSH new-project source-folder picker: compact, no nested modal. */\n.rss-project-flow{box-sizing:border-box;display:flex;flex-direction:column;gap:12px;min-width:0;width:100%;font:inherit;color:inherit}\n.rss-project-flow *{box-sizing:border-box}\n.rss-project-modes{display:grid;grid-template-columns:1fr 1fr;gap:5px;padding:4px;border:1px solid var(--rss-line,#d8dee8);background:var(--rss-surface,#f4f6f9);border-radius:10px}\n.rss-project-modes button{border:1px solid transparent;border-radius:7px;background:transparent;color:inherit;font:inherit;font-size:13px;padding:9px 12px;cursor:pointer}\n.rss-project-modes button.rss-project-active{background:#eaf2ff!important;border-color:transparent!important;color:#2056b5!important;box-shadow:none!important;font-weight:650}\n.rss-project-modes button.rss-project-active:hover{background:#dfebff!important}\n.rss-project-local{border:1px dashed var(--rss-line,#d8dee8);padding:24px;border-radius:10px;text-align:center}\n.rss-project-local p,.rss-project-hint{font-size:12px;color:var(--rss-secondary,#697386);margin:8px}\n.rss-project-local button{margin-top:10px}\n.rss-project-remote{display:flex;flex-direction:column;gap:10px;min-width:0}\n.rss-project-label{display:flex;flex-direction:column;gap:6px;font-size:12px;font-weight:600}\n.rss-project-label select,.rss-project-path-row input{width:100%;min-width:0;padding:8px 10px;min-height:35px;font:inherit;font-size:13px;color:inherit;border:1px solid var(--rss-line,#d8dee8);border-radius:7px;background:var(--rss-bg,#fff)}\n.rss-project-path-row{display:flex;gap:5px;align-items:center;min-width:0}\n.rss-project-path-row form{display:flex;min-width:0;flex:1;gap:5px}\n.rss-project-path-row button{min-width:34px;border:1px solid var(--rss-line,#d8dee8);border-radius:7px;background:var(--rss-bg,#fff);color:inherit;padding:6px 8px;cursor:pointer;font-size:13px}\n.rss-project-dir-list{min-height:110px;max-height:225px;overflow:auto;border:1px solid var(--rss-line,#d8dee8);border-radius:9px;background:var(--rss-bg,#fff)}\n.rss-project-dir-list>button{display:flex;gap:10px;width:100%;align-items:center;text-align:left;border:0;border-bottom:1px solid var(--rss-line,#e9edf2);background:transparent;color:inherit;cursor:pointer;padding:10px 12px;font:inherit;font-size:12px}\n.rss-project-dir-list>button:last-child{border-bottom:0}\n.rss-project-dir-list>button span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.rss-project-dir-list>button:hover{background:var(--rss-surface,#f5f7fb)}\n.rss-project-selected{font-size:11px;color:var(--rss-secondary,#697386);min-width:0}\n.rss-project-selected code{display:block;overflow-wrap:anywhere;padding:6px 0;color:inherit;font:12px/1.6 ui-monospace,'Cascadia Code',Consolas,'Liberation Mono',monospace;user-select:text}\n.rss-project-footer{display:flex;justify-content:flex-end;gap:8px;padding-top:12px;border-top:0}\n.rss-project-footer button:disabled{opacity:.45;cursor:not-allowed}\n.rss-project-error{padding:10px;border-radius:8px;background:rgba(210,45,45,.08);color:#b63636;font-size:12px}\n@media(max-width:440px){.rss-project-path-row{flex-wrap:wrap}.rss-project-path-row form{flex-basis:75%}.rss-project-footer button{min-height:36px}}\n\n/* Match DSH light/dark host automatically instead of applying Settings light vars. */\n.rss-project-flow{--rss-bg:transparent;--rss-surface:color-mix(in srgb,currentColor 6%,transparent);--rss-line:color-mix(in srgb,currentColor 18%,transparent);--rss-secondary:color-mix(in srgb,currentColor 70%,transparent)}\n.rss-project-flow .rss-btn{padding:8px 14px;border:1px solid var(--rss-line);border-radius:8px;background:var(--rss-bg);color:inherit;cursor:pointer;font:inherit;font-size:13px;font-weight:550;min-height:35px}\n.rss-project-flow .rss-btn.rss-primary{border-color:transparent;background:#3768db;color:white}\n.rss-project-flow .rss-btn.rss-primary:hover:not(:disabled){background:#285ac6}\n.rss-project-flow :is(button,input,select):focus-visible{outline:2px solid #5486ee;outline-offset:2px}\n\n\n/* Workspace picker is a viewport modal, not inline content inside the home or\n   sidebar directoryFlow holes. This also prevents the \"DSH 项目\" narrow column\n   from clipping the entire picker when initiated via Add Workspace. */\n.rss-directory-backdrop {\n  position: fixed !important; inset: 0 !important; z-index: 2147482500 !important;\n  display: flex !important; align-items: center; justify-content: center;\n  background: rgba(10, 18, 32, .48) !important;\n  backdrop-filter: blur(2px); padding: 20px;\n}\n.rss-directory-dialog {\n  box-sizing: border-box; width: min(560px, calc(100vw - 32px));\n  max-height: min(90dvh, 780px); overflow: hidden; overscroll-behavior: contain;\n  display: flex; flex-direction: column;\n  padding: 23px 24px 20px; border-radius: 14px;\n  background: #fff !important; color: #202733 !important;\n  box-shadow: 0 24px 72px rgba(0, 0, 0, .25);\n  border: 1px solid rgba(0,0,0,.07);\n}\n.rss-directory-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 20px; margin-bottom: 19px; }\n.rss-directory-head h2 { margin: 0 0 5px; font-size: 18px; font-weight: 700; line-height: 1.3; color: inherit; }\n.rss-directory-head p { margin: 0; font-size: 12px; line-height: 1.5; color: #677284; }\n.rss-directory-close {\n  border: 1px solid #dce2eb; color: #4c5869; background: #fff;\n  border-radius: 8px; width: 32px; height: 32px; font-size: 20px;\n  cursor: pointer; flex: 0 0 auto;\n}\n.rss-directory-dialog .rss-project-flow { display: flex; width: 100%; min-height: 0; flex: 1 1 auto; overflow: hidden; }\n.rss-directory-dialog .rss-project-remote { min-height: 0; flex: 1 1 auto; }\n.rss-directory-dialog .rss-project-dir-list { min-height: 100px; max-height: min(34vh, 290px); overflow-y: auto; overscroll-behavior: contain; flex: 1 1 auto; }\n.rss-directory-dialog .rss-project-footer { flex: none; }\n.rss-directory-dialog .rss-project-selected { flex: none; }\n.rss-directory-dialog .rss-project-footer { margin-top: 2px; padding-top: 14px; border-top:0!important; }\n.rss-directory-dialog .rss-project-label select,\n.rss-directory-dialog .rss-project-path-row input { color: #202733 !important; background: #fff !important; }\n@media (prefers-color-scheme: dark) {\n  .rss-directory-dialog { background: #24262b !important; color: #f0f1f5 !important; border-color: #454951; }\n  .rss-directory-head p { color: #a7adbb; }\n  .rss-directory-close { background: #32353c; color: #f0f1f5; border-color: #51545e; }\n  .rss-directory-dialog .rss-project-label select,\n  .rss-directory-dialog .rss-project-path-row input { background: #2f3239 !important; color: #f0f1f5 !important; }\n}\n@media(max-width: 540px) {\n  .rss-directory-backdrop { padding: 10px; }\n  .rss-directory-dialog { width: calc(100vw - 20px); max-height: 92dvh; padding: 16px; }\n}\n\n\n\n/* Compact native workspace picker controls: equal-height icon buttons and a\n   deliberately inset SSH host chevron, consistent in light and dark DSH. */\n.rss-directory-dialog .rss-project-select-wrap {\n  position: relative; display: block; width: 100%; min-width: 0;\n}\n.rss-directory-dialog .rss-project-select-wrap select {\n  display: block; width: 100%; min-height: 38px;\n  padding: 8px 42px 8px 12px !important; appearance: none;\n  -webkit-appearance: none; cursor: pointer; line-height: 20px;\n}\n.rss-directory-dialog .rss-project-select-chevron {\n  position: absolute; top: 50%; right: 14px; transform: translateY(-50%) rotate(90deg);\n  display: inline-flex; align-items: center; justify-content: center;\n  pointer-events: none; color: currentColor; opacity: .65;\n}\n.rss-directory-dialog .rss-project-path-row {\n  display: flex; align-items: stretch; gap: 7px; min-width: 0;\n}\n.rss-directory-dialog .rss-project-path-row form {\n  display: flex; gap: 7px; min-width: 0; flex: 1 1 auto; align-items: stretch;\n}\n.rss-directory-dialog .rss-project-path-row input {\n  min-width: 0; width: 100%; flex: 1 1 auto;\n  min-height: 38px; height: 38px; padding: 8px 11px !important;\n  font-family: ui-monospace, SFMono-Regular, Consolas, monospace;\n}\n.rss-directory-dialog .rss-project-path-row button.rss-project-nav-button {\n  flex: 0 0 38px; width: 38px; min-width: 38px; height: 38px;\n  min-height: 38px; padding: 0; border-radius: 8px;\n  display: inline-flex; align-items: center; justify-content: center;\n}\n.rss-directory-dialog .rss-project-path-row button.rss-project-nav-button:hover:not(:disabled) {\n  background: color-mix(in srgb, currentColor 9%, transparent);\n}\n.rss-directory-dialog .rss-project-path-row button.rss-project-nav-button:disabled {\n  opacity: .45; cursor: default;\n}\n@media(max-width:440px) {\n  .rss-directory-dialog .rss-project-path-row { flex-wrap: nowrap; }\n  .rss-directory-dialog .rss-project-path-row form { flex-basis: auto; }\n  .rss-directory-dialog .rss-project-path-row button.rss-project-nav-button {\n    flex-basis: 34px; width: 34px; min-width: 34px;\n  }\n}\n\n\n/*\n * Native Settings integration — the Settings modal already supplies its own\n * surface. Never paint a second, full-width rectangle inside settings.section.\n * Use separators and subtle hover states like the built-in General tab.\n * Scoped exclusively to Settings; the SSH source-folder dialog keeps its\n * own separate opaque modal surface.\n */\n.rss-settings-container,\n.rss-settings-container .rss-app,\n.rss-settings-container .rss-topbar,\n.rss-settings-container .rss-hosts,\n.rss-settings-container .rss-main {\n  background: transparent !important;\n}\n.rss-settings-container .rss-app {\n  color: inherit;\n}\n.rss-settings-container .rss-topbar {\n  min-height: 52px;\n  border-bottom: 1px solid var(--rss-line);\n  padding: 4px 0 13px;\n}\n.rss-settings-container .rss-hosts {\n  padding: 16px 0 13px;\n}\n.rss-settings-container .rss-main {\n  padding-top: 17px;\n}\n.rss-settings-container .rss-app .rss-host {\n  background: transparent !important;\n  border-color: transparent;\n  border-radius: 8px;\n}\n.rss-settings-container .rss-app .rss-host:hover {\n  background: var(--rss-hover) !important;\n}\n.rss-settings-container .rss-app .rss-host.rss-selected {\n  background: var(--rss-tint) !important;\n  border-color: var(--rss-line);\n}\n.rss-settings-container .rss-host-icon {\n  background: transparent !important;\n  border-color: var(--rss-line);\n  color: var(--rss-secondary);\n}\n.rss-settings-container .rss-filelist,\n.rss-settings-container .rss-app .rss-file-row {\n  background: transparent !important;\n}\n.rss-settings-container .rss-workspace-actions {\n  background: transparent !important;\n  border: 0;\n  border-top: 1px solid var(--rss-line);\n  border-bottom: 1px solid var(--rss-line);\n  border-radius: 0;\n  padding: 13px 0;\n}.rss-settings-container .rss-path-form{\n  background: var(--rss-subtle) !important;\n}\n.rss-settings-container .rss-app .rss-btn:not(.rss-primary) {\n  background: transparent !important;\n  border-color: var(--rss-line);\n}\n.rss-settings-container .rss-app .rss-btn:not(.rss-primary):hover:not(:disabled) {\n  background: var(--rss-hover) !important;\n}\n@media (prefers-color-scheme: dark) {\n  .rss-settings-container {\n    --rss-bg: #29292d;\n    --rss-subtle: rgba(255,255,255,.035);\n    --rss-hover: rgba(255,255,255,.075);\n    --rss-tint: rgba(255,255,255,.055);\n    --rss-tint-border: rgba(255,255,255,.13);\n    --rss-line: rgba(255,255,255,.14);\n    --rss-text: #eeeeef;\n    --rss-secondary: #b1b1b6;\n    --rss-muted: #97979f;\n  }\n}\n\n\n/* One divider between \"添加为 DSH 工作区\" and the recent directories:\n   the workspace actions already draw the lower separator. */\n.rss-settings-container .rss-recent-wrap {\n  border-top: 0 !important;\n  margin: 8px 0 8px;\n  padding-top: 0;\n  min-width: 0;\n}\n.rss-settings-container .rss-recent-heading {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  min-height: 34px;\n}\n.rss-settings-container .rss-recent-toggle {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  flex: 1 1 auto;\n  min-width: 0;\n  padding: 7px 2px;\n  color: var(--rss-secondary);\n  font-size: 11.5px;\n  background: transparent !important;\n  border: 0;\n  text-align: left;\n}\n.rss-settings-container .rss-recent-toggle svg {\n  transition: transform .15s ease;\n  flex: none;\n}\n.rss-settings-container .rss-recent-toggle[aria-expanded=\"true\"] svg {\n  transform: rotate(90deg);\n}\n.rss-settings-container .rss-recent-clear {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  flex: 0 0 auto;\n  border: 0;\n  background: transparent !important;\n  border-radius: 6px;\n  padding: 6px 7px;\n  font-size: 11px;\n  color: var(--rss-secondary);\n  white-space: nowrap;\n}\n.rss-settings-container .rss-recent-clear:hover:not(:disabled) {\n  background: var(--rss-hover) !important;\n  color: var(--rss-text);\n}\n.rss-settings-container .rss-recent-empty {\n  font-size: 11px;\n  color: var(--rss-muted);\n  margin: 6px 7px 11px;\n}\n.rss-settings-container .rss-recent-items { padding-bottom: 7px; }\n\n/*\n * DSH's sidebar xterm explicitly creates a DOM-rendered block cursor and its\n * own CSS gives it an opaque background, overriding DECSCUSR 5 when zsh/themes\n * reset the cursor. Render that block marker visually as a thin bar instead,\n * without modifying the SSH PTY, keyboard handling or local terminal routing.\n * Scope to DSH sidebar terminals, never the Settings panel or other inputs.\n */\nbody [data-sidebar-terminal] .xterm .xterm-rows .xterm-cursor.xterm-cursor-block {\n  background-color: transparent !important;\n  color: inherit !important;\n  border: 0 !important;\n  outline: 0 !important;\n  box-shadow: inset 2px 0 0 var(--terminal-cursor, currentColor);\n}\n@keyframes rss-terminal-bar-blink {\n  0%, 49% { box-shadow: inset 2px 0 0 var(--terminal-cursor, currentColor); }\n  50%, 100% { box-shadow: none; }\n}\nbody [data-sidebar-terminal] .xterm .xterm-rows .xterm-cursor.xterm-cursor-block.xterm-cursor-blink {\n  animation: rss-terminal-bar-blink 1s step-end infinite !important;\n}\n\n\n\n/* Read-only Git status, designed for the native Settings column. */\n.rss-settings-container .rss-git-tab{display:flex;flex-direction:column;gap:12px;padding:14px 0 8px;min-width:0}\n.rss-git-toolbar{display:flex;justify-content:space-between;align-items:center;gap:12px}\n.rss-git-toolbar>div{min-width:0;flex:1}\n.rss-git-toolbar strong{font-size:13px;font-weight:650}\n.rss-git-toolbar p{font-size:11px;color:var(--rss-secondary);margin:2px 0 0}\n.rss-settings-container .rss-git-refresh{flex:0 0 32px;width:32px;height:32px;min-width:32px;padding:0!important}\n.rss-git-blank,.rss-git-clean{border-radius:8px;padding:15px 12px;color:var(--rss-secondary);font-size:12px;background:var(--rss-subtle);text-align:center}\n.rss-git-clean{display:flex;align-items:center;justify-content:center;gap:8px;color:var(--rss-green)}\n.rss-git-overview{padding:12px;border-radius:10px;background:var(--rss-subtle);border:1px solid var(--rss-line);display:flex;flex-direction:column;gap:12px}\n.rss-git-branch{display:flex;align-items:center;gap:7px;min-width:0;color:var(--rss-text);font-size:12px;font-weight:650}\n.rss-git-branch svg{color:var(--rss-accent);flex:none}\n.rss-git-branch>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:600 12px ui-monospace,'Cascadia Code',Consolas,monospace}\n.rss-git-branch small{font-size:10px;color:var(--rss-secondary);font-weight:400;flex:none}\n.rss-git-metrics{display:flex;gap:6px;flex-wrap:wrap}\n.rss-git-metric{font-size:10.5px;padding:3px 8px;border-radius:6px;background:var(--rss-bg);color:var(--rss-secondary);border:1px solid var(--rss-line)}\n.rss-git-section-title{display:flex;align-items:center;justify-content:space-between;gap:8px}\n.rss-git-section-title strong{font-size:12px;font-weight:650}\n.rss-git-section-title span{font-size:10.5px;color:var(--rss-secondary)}\n.rss-git-files{border:1px solid var(--rss-line);border-radius:9px;overflow-y:auto;max-height:240px}\n.rss-git-file{display:flex;align-items:center;gap:9px;min-height:37px;padding:7px 11px;border-bottom:1px solid var(--rss-line);background:transparent}\n.rss-git-file:last-child{border-bottom:0}\n.rss-git-file-icon{color:var(--rss-muted);flex:none;display:flex}\n.rss-git-file-name{font:11px/1.4 ui-monospace,'Cascadia Code',Consolas,monospace;min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.rss-git-file-badge{flex:none;font-size:10px;line-height:1.5;padding:2px 7px;border-radius:5px}\n.rss-git-untracked{background:color-mix(in srgb,#d99a23 10%,transparent);color:#98710d;border-color:transparent}\n.rss-git-modified{background:color-mix(in srgb,#e68b48 9%,transparent);color:#b35a24;border-color:transparent}\n.rss-git-staged{background:color-mix(in srgb,var(--rss-green) 9%,transparent);color:var(--rss-green);border-color:transparent}\n.rss-git-conflict{background:color-mix(in srgb,var(--rss-red) 9%,transparent);color:var(--rss-red);border-color:transparent}\n.rss-git-details{border:1px solid var(--rss-line);border-radius:8px;padding:0 11px}\n.rss-git-details summary{display:flex;align-items:center;gap:8px;cursor:pointer;padding:10px 0;font-size:11px;color:var(--rss-secondary);list-style:none}\n.rss-git-details summary::-webkit-details-marker{display:none}\n.rss-git-details summary svg{transition:transform .15s}\n.rss-git-details[open] summary svg{transform:rotate(90deg)}\n.rss-git-details>div{padding-bottom:11px}\n.rss-git-details>div>span{font-size:10px;color:var(--rss-secondary)}\n.rss-git-details pre{background:var(--rss-subtle);border-radius:6px;max-height:160px;overflow:auto;padding:9px;font:11px/1.5 ui-monospace,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere;margin:5px 0 0}\n.rss-git-history-title{margin-top:3px}\n.rss-git-history{display:flex;flex-direction:column}\n.rss-git-commit{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:7px;align-items:center;padding:8px 0;border-bottom:1px solid var(--rss-line);font-size:11px}\n.rss-git-commit-subject{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.rss-git-commit code{font:10px ui-monospace,Consolas,monospace;color:var(--rss-secondary)}\n.rss-git-commit time{grid-column:1/-1;font-size:10px;color:var(--rss-muted)}\n.rss-git-history-empty,.rss-git-footnote{font-size:11px;color:var(--rss-muted);margin:0}\n.rss-git-footnote{border-top:1px solid var(--rss-line);padding-top:10px;line-height:1.6}\n.rss-git-error{font-size:12px;color:var(--rss-red)}\n@media(prefers-color-scheme:dark){\n .rss-git-untracked{color:#f4c774}\n .rss-git-modified{color:#f2b58b}\n .rss-directory-dialog .rss-project-modes button.rss-project-active{background:#263d66!important;border-color:transparent!important;color:#cfe1ff!important;box-shadow:none!important}\n .rss-directory-dialog .rss-project-modes button.rss-project-active:hover{background:#304d80!important}\n}\n\n/* In-app Host directory browsing for DSH Web (no native OS picker). */\n.rss-directory-dialog .rss-local-options {\n  display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;\n  gap:10px;min-width:0;\n}\n.rss-directory-dialog .rss-local-hidden {\n  display:inline-flex;align-items:center;gap:7px;white-space:nowrap;\n  font-size:12px;color:var(--rss-secondary);cursor:pointer;\n}\n.rss-directory-dialog .rss-local-hidden input {accent-color:#3768db;}\n.rss-directory-dialog .rss-local-create {\n  display:flex;align-items:center;gap:7px;min-width:0;flex:1 1 190px;justify-content:flex-end;\n}\n.rss-directory-dialog .rss-local-create input {\n  min-width:90px;max-width:220px;width:100%;min-height:35px;padding:7px 10px;\n  border:1px solid var(--rss-line);border-radius:7px;\n  background:var(--rss-bg);color:inherit;font:inherit;font-size:12px;\n}\n.rss-directory-dialog .rss-local-create button {flex:none;}\n@media(max-width:440px) {\n  .rss-directory-dialog .rss-local-create {flex-basis:100%;}\n  .rss-directory-dialog .rss-local-create input {max-width:none;}\n}\n\n/* Read-only Jupyter Notebook Viewer. No nested vh-limited scrollpane: the\n * workspace document preview remains the only vertical scrolling surface. */\n.rss-notebook-container { --nb-blue:#3975d0; width:100%;min-width:0;padding:10px 8px 20px;font-size:13px }\n.rss-notebook-container * { box-sizing:border-box }\n.rss-notebook-container button,.rss-notebook-container input,.rss-notebook-container select {font:inherit}\n.rss-notebook-container button {cursor:pointer;color:inherit;border:1px solid color-mix(in srgb,currentColor 18%,transparent);border-radius:7px;background:transparent;padding:7px 11px}\n.rss-notebook-container button:disabled {cursor:not-allowed;opacity:.55}\n.rss-notebook-container button:hover:not(:disabled) {background:color-mix(in srgb,currentColor 6%,transparent)}\n.rss-notebook-container :is(button,input,select):focus-visible {outline:2px solid var(--nb-blue);outline-offset:2px}\n.rss-nb-top {display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px}\n.rss-nb-top strong {font-size:16px}\n.rss-nb-top p {margin:4px 0 0;opacity:.65;line-height:1.5}\n.rss-nb-switch {display:flex;gap:5px}\n.rss-nb-switch button[aria-pressed=true] {border-color:#3975d0;color:#3975d0;background:rgba(57,117,208,.07)}\n.rss-nb-picker,.rss-nb-remote {padding:12px;border:1px solid color-mix(in srgb,currentColor 17%,transparent);border-radius:9px;margin-bottom:12px}\n.rss-nb-picker label {display:flex;flex-wrap:wrap;align-items:center;gap:12px;font-weight:600}\n.rss-nb-picker input {font-size:12px;max-width:100%;font-weight:400}\n.rss-nb-picker small {display:block;margin-top:10px;opacity:.65}\n.rss-nb-controls {display:flex;flex-wrap:wrap;align-items:end;gap:10px}\n.rss-nb-controls label {display:grid;gap:5px;opacity:.75;flex:1;min-width:145px}\n.rss-nb-controls input,.rss-nb-controls select {width:100%;padding:7px;border:1px solid color-mix(in srgb,currentColor 17%,transparent);border-radius:7px;background:transparent;color:inherit}\n.rss-nb-files {max-height:240px;overflow:auto;border-top:1px solid color-mix(in srgb,currentColor 17%,transparent);margin-top:12px;padding-top:8px;display:grid;gap:4px}\n.rss-nb-files button {text-align:left;border:0;white-space:normal;overflow-wrap:anywhere}\n\n/* These rules are scoped to the actual DSH document slot, not its Settings UI. */\n/* Consume the host's resolved typography and semantic palette, not the raw\n * user font list. Defaults keep previews usable on older DSH releases.\n * Variables live on the preview, so changes on body cascade without remounting. */\n.rss-nb-document,.rss-nb-status {\n  --nb-font-text:var(--dsw-font-family,system-ui,sans-serif);\n  --nb-font-code:var(--ds-font-family-code,ui-monospace,SFMono-Regular,Consolas,monospace);\n  --nb-size-text:var(--dsh-content-font-size,14px);\n  --nb-size-code:var(--dsh-code-font-size,13px);\n  --nb-size-secondary:var(--dsh-content-font-size-secondary,calc(var(--nb-size-text) - 1px));\n  --nb-border:var(--dsw-alias-border-l2,color-mix(in srgb,currentColor 13%,transparent));\n  --nb-subtle:var(--dsw-alias-markdown-code-block,color-mix(in srgb,currentColor 4%,transparent));\n  --nb-muted:var(--dsw-alias-label-secondary,color-mix(in srgb,currentColor 65%,transparent));\n  --nb-accent:var(--dsw-alias-state-business-primary,#3975d0);\n  --nb-error:var(--dsw-alias-state-error-primary,#b73549);\n  --nb-focus:var(--dsw-focus-ring-color,var(--nb-accent));\n  --nb-keyword:var(--shiki-token-keyword,#8654c4);\n  --nb-string:var(--shiki-token-string,#258455);\n  --nb-comment:var(--shiki-token-comment,#64748b);\n  --nb-number:var(--shiki-token-constant,#956514);\n  --nb-function:var(--shiki-token-function,#2774c7);\n  color:var(--dsw-alias-label-primary,inherit);\n  font-family:var(--nb-font-text);\n  font-size:var(--nb-size-text);\n}\n/* Legacy hosts may expose the dark attribute but not yet the syntax tokens. */\nbody[data-ds-dark-theme] :is(.rss-nb-document,.rss-nb-status) {\n  --nb-accent:var(--dsw-alias-state-business-primary,#7aaaff);\n  --nb-error:var(--dsw-alias-state-error-primary,#ff8796);\n  --nb-keyword:var(--shiki-token-keyword,#d2b4fc);\n  --nb-string:var(--shiki-token-string,#78dba5);\n  --nb-comment:var(--shiki-token-comment,#a9b5c3);\n  --nb-number:var(--shiki-token-constant,#e6b970);\n  --nb-function:var(--shiki-token-function,#8bbdff);\n}\n.rss-nb-document {box-sizing:border-box;width:100%;height:auto;min-height:100%;max-height:none;max-width:none;overflow:visible;min-width:0;padding:0 0 36px;border:0;background:transparent}\n.rss-nb-document * {box-sizing:border-box}\n.rss-nb-document-head {display:flex;align-items:center;justify-content:space-between;gap:12px;min-width:0;padding:12px 20px;border-bottom:1px solid var(--nb-border);color:var(--nb-muted);font-size:var(--nb-size-secondary)}\n.rss-nb-document-title {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:var(--nb-font-text);color:inherit;font-weight:600}\n.rss-nb-document-meta {flex-shrink:0}\n.rss-nb-page {width:100%;max-width:1220px;min-width:0;margin:0 auto;padding:18px 24px 30px}\n.rss-nb-cell {margin:0 0 12px;min-width:0;max-width:100%;overflow-wrap:break-word}\n.rss-nb-cell.rss-nb-markdown {border:0}\n.rss-nb-markdown {font:var(--dsw-font-markdown-base,var(--nb-size-text)/1.75 var(--nb-font-text));overflow-wrap:anywhere}\n.rss-nb-markdown p {margin:8px 0 16px;line-height:inherit;white-space:normal}\n.rss-nb-markdown code {font:var(--dsw-font-markdown-code,calc(var(--nb-size-code) + 1px)/1.5 var(--nb-font-code));padding:2px 4px;border-radius:3px;background:var(--nb-subtle)}\n.rss-nb-heading {margin:18px 0 12px}\n.rss-nb-h1 {font:var(--dsw-font-markdown-h1,700 calc(var(--nb-size-text) + 10px)/1.38 var(--nb-font-text));margin-top:12px}\n.rss-nb-h2 {font:var(--dsw-font-markdown-h2,700 calc(var(--nb-size-text) + 6px)/1.38 var(--nb-font-text))}\n.rss-nb-h3 {font:var(--dsw-font-markdown-h3,700 calc(var(--nb-size-text) + 3px)/1.38 var(--nb-font-text))}\n.rss-nb-h4,.rss-nb-h5,.rss-nb-h6 {font:var(--dsw-font-markdown-h4,600 var(--nb-size-text)/1.38 var(--nb-font-text))}\n.rss-nb-listitem {display:flex;gap:8px;align-items:flex-start;line-height:inherit;margin:2px 0}\n.rss-nb-li-marker {flex:none;min-width:1.5em;text-align:right;color:var(--nb-muted)}\n.rss-nb-li-text {flex:1 1 auto;min-width:0}\n.rss-nb-li-1 {margin-left:1.5em}\n.rss-nb-li-2 {margin-left:3em}\n.rss-nb-li-3 {margin-left:4.5em}\n.rss-nb-markdown strong {font-weight:600}\n.rss-nb-markdown em {font-style:italic}\n.rss-nb-markdown del {text-decoration:line-through;color:var(--nb-muted)}\n.rss-nb-markdown hr {border:0;border-top:1px solid var(--nb-border);margin:16px 0}\n.rss-nb-markdown blockquote p:first-child {margin-top:0}\n.rss-nb-markdown blockquote p:last-child {margin-bottom:0}\n.rss-nb-markdown blockquote {border-left:3px solid var(--nb-border);padding-left:12px;margin:10px 0;color:var(--nb-muted)}\n.rss-nb-md-code {padding:12px;border:1px solid var(--nb-border);border-radius:6px;background:var(--nb-subtle);font:var(--dsw-font-markdown-code-block,var(--nb-size-code)/1.55 var(--nb-font-code));overflow-x:auto;white-space:pre}\n.rss-nb-cell-stack {display:flex;flex-direction:column;gap:5px;min-width:0;width:100%}\n.rss-nb-cell-label {font:var(--dsw-font-markdown-code-block-small,var(--nb-size-code)/1.5 var(--nb-font-code));white-space:nowrap;text-align:left;padding:0 0 0 2px;color:var(--nb-accent)}\n.rss-nb-cell-main {min-width:0}\n.rss-nb-code-scroll {background:var(--nb-subtle);border:1px solid var(--nb-border);border-radius:7px;width:100%;max-width:100%;overflow-x:auto;overflow-y:visible;overscroll-behavior-x:contain;tab-size:4}\n.rss-nb-code-scroll:focus-visible,.rss-nb-table-wrap:focus-visible {outline:var(--dsw-focus-ring-width,2px) solid var(--nb-focus);outline-offset:2px}\n.rss-nb-code-lines {display:table;min-width:100%;width:max-content;padding:9px 0;font:var(--dsw-font-markdown-code-block,var(--nb-size-code)/1.65 var(--nb-font-code))}\n.rss-nb-code-line {display:table-row}\n.rss-nb-code-line:hover {background:color-mix(in srgb,currentColor 4%,transparent)}\n.rss-nb-line-number,.rss-nb-line-content {display:table-cell;white-space:pre}\n.rss-nb-line-number {position:sticky;left:0;z-index:1;min-width:max(32px,5ch);width:max(32px,5ch);padding:0 6px 0 3px;text-align:right;user-select:none;color:var(--nb-muted);border-right:1px solid var(--nb-border);background:var(--nb-subtle)}\n.rss-nb-line-content {padding-left:12px;padding-right:20px}\n.rss-nb-token-keyword {color:var(--nb-keyword);font-weight:600}\n.rss-nb-token-string {color:var(--nb-string)}\n.rss-nb-token-comment {color:var(--nb-comment);font-style:italic}\n.rss-nb-token-number {color:var(--nb-number)}\n.rss-nb-token-function,.rss-nb-token-builtin {color:var(--nb-function)}\n.rss-nb-truncated {color:var(--nb-muted);font-size:var(--nb-size-secondary);padding:8px 12px;border-top:1px solid var(--nb-border)}\n.rss-nb-output,.rss-nb-stream,.rss-nb-error {max-width:100%;margin:12px 0 4px;padding:9px 12px;overflow-x:auto;white-space:pre;font:var(--dsw-font-markdown-code-block,var(--nb-size-code)/1.6 var(--nb-font-code));background:transparent;border-left:2px solid var(--nb-border);border-radius:0}\n.rss-nb-error {color:var(--nb-error);border-left-color:var(--nb-error)}\n.rss-nb-output img {display:block;max-width:100%;height:auto;object-fit:contain}\n.rss-nb-rich-markdown {margin-top:12px}\n.rss-nb-table-wrap {max-width:100%;width:100%;overflow-x:auto;margin:10px 0 16px;border:1px solid var(--nb-border);border-radius:7px;overscroll-behavior-x:contain}\n.rss-nb-dataframe {border-collapse:collapse;border-spacing:0;width:max-content;min-width:60%;font:var(--dsw-font-markdown-table,var(--nb-size-secondary)/1.5 var(--nb-font-text));color:inherit;text-align:left}\n.rss-nb-dataframe th,.rss-nb-dataframe td {font:inherit;white-space:pre;padding:7px 12px;border-bottom:1px solid var(--nb-border);text-align:left}\n.rss-nb-dataframe th {font:var(--dsw-font-markdown-table-head,600 var(--nb-size-secondary)/1.5 var(--nb-font-text));background:var(--nb-subtle)}\n.rss-nb-dataframe tr:last-child > * {border-bottom:0}\n.rss-nb-dataframe tr:nth-child(even) td {background:color-mix(in srgb,currentColor 2%,transparent)}\n.rss-nb-alert {color:var(--nb-error);padding:12px;border:1px solid color-mix(in srgb,var(--nb-error) 35%,transparent);border-radius:8px;overflow-wrap:anywhere}\n.rss-nb-muted {color:var(--nb-muted);margin:12px 0;line-height:1.5}\n@media (max-width:680px) {\n  .rss-nb-document-head {padding:9px 12px;gap:7px}\n  .rss-nb-page {padding:12px 9px 24px}\n  .rss-nb-cell-stack {gap:4px}\n  .rss-nb-cell-label {padding:0 0 0 1px}\n  .rss-nb-line-number {min-width:max(30px,5ch);width:max(30px,5ch)}\n}\n";
    // Package versions and browser/host API compatibility are independent.
    // A host-only release must not be reported as an incompatible UI build.
    const CLIENT_VERSION = "1.2.0-dsh04.1";
    // Bump only when the browser<->host API contract changes incompatibly.
    const CLIENT_API_VERSION = 1;

    function buildWarningForState(next) {
      if (next && Object.prototype.hasOwnProperty.call(next, 'apiVersion')) {
        if (next.apiVersion === CLIENT_API_VERSION) return '';
        return 'Remote SSH 服务端 API 与界面不兼容（服务端 API ' +
          String(next.apiVersion) + '，界面 API ' + CLIENT_API_VERSION +
          '）。请完全重启 DSH Host 后硬刷新页面。';
      }
      // Backward compatibility with old hosts that do not report apiVersion:
      // retain a warning only if the package build also differs. This catches
      // the common case of an old Host ESM module left loaded after upgrade.
      if (next?.version === CLIENT_VERSION) return '';
      return 'Remote SSH 服务端尚未提供 API 兼容性标识（服务端 ' +
        (next?.version || '未知') + '，界面 ' + CLIENT_VERSION +
        '）。可能仍运行旧插件，请重启 DSH Host 并硬刷新页面。';
    }
    const iconPaths = {
      server: '<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01"/>',
      terminal: '<rect x="2" y="3" width="20" height="18" rx="3"/><path d="m7 9 3 3-3 3m6 0h4"/>',
      folder: '<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
      file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
      x: '<path d="M18 6 6 18M6 6l12 12"/>',
      plus: '<path d="M12 5v14M5 12h14"/>',
      refresh: '<path d="M20 11a8 8 0 0 0-14-5L4 8M4 4v4h4M4 13a8 8 0 0 0 14 5l2-2m0 4v-4h-4"/>',
      arrow: '<path d="M5 12h14m-7-7 7 7-7 7"/>',
      back: '<path d="m15 18-6-6 6-6"/>',
      chevron: '<path d="m9 18 6-6-6-6"/>',
      check: '<path d="m4 12 5 5L20 6"/>',
      shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/>',
      alert: '<path d="m12 3 10 18H2L12 3z"/><path d="M12 9v4m0 4h.01"/>',
      search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
      branch: '<path d="M6 3v12a4 4 0 0 0 4 4h8"/><circle cx="6" cy="4" r="2"/><circle cx="18" cy="19" r="2"/><path d="M6 9h9a3 3 0 0 0 3-3V5"/><circle cx="18" cy="4" r="2"/>',
      trash: '<path d="M3 6h18M8 6V4h8v2m3 0-1 15H6L5 6m5 4v7m4-7v7"/>',
      edit: '<path d="m15 5 4 4M4 20l5-.8L20 8a2.8 2.8 0 0 0-4-4L4.8 15z"/>',
      home: '<path d="m3 10 9-7 9 7v10H3zM9 20v-7h6v7"/>',
      copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
      cloud: '<path d="M7 19h10a5 5 0 0 0 1-9.9A7 7 0 0 0 4 11a4 4 0 0 0 3 8"/>',
    };
    function Icon({ name, size = 18 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', stroke: 'currentColor', fill: 'none', strokeWidth: 1.7,
        strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, dangerouslySetInnerHTML: { __html: iconPaths[name] || iconPaths.server } });
    }
    function Button({ children, icon, variant, small, onClick, disabled, title, type = 'button', className = '' }) {
      return h('button', { type, title, 'aria-label': !children ? (title || undefined) : undefined, disabled, onClick, className: ['rss-btn', variant ? 'rss-' + variant : '', small ? 'rss-small' : '', className].join(' ') },
        icon && h(Icon, { name: icon, size: small ? 15 : 17 }), children);
    }
    function api(route, payload) {
      const opts = payload === undefined ? { method: 'GET' } : {
        method: 'POST', headers: { 'content-type': 'application/json', 'x-dsh-remote-ssh': '1' }, body: JSON.stringify(payload)
      };
      return fetch('/api/remote-ssh' + route, { credentials: 'same-origin', cache: 'no-store', ...opts })
        .then(async response => {
          const data = await response.json().catch(() => ({}));
          if (!response.ok || !data.ok) {
            const message = data.error || ('HTTP ' + response.status);
            if (response.status === 405 || /method not allowed/i.test(message)) {
              throw Error('服务端 Remote SSH 插件版本过旧，无法读取 SSH Config。请完全退出并重启 DSH 客户端（不是仅刷新页面），再硬刷新本页后重试。原始错误：' + message);
            }
            throw Error(message);
          }
          return data;
        });
    }

    // Pure presentation of git status --short --branch; never execute paths.
    function gitPresentation(snapshot) {
      const lines = String(snapshot?.status || '').split(/\r?\n/).filter(Boolean);
      const head = lines[0]?.startsWith('## ') ? lines.shift().slice(3) : '';
      const unborn = /^(?:No commits yet on|Initial commit on) /i.test(head);
      const branch = unborn ? head.replace(/^(?:No commits yet on|Initial commit on)\s+/i, '') : head.split('...')[0];
      const files = lines.filter(line => /^[ MTADRCU?!]{2} /.test(line)).map(line => {
        const xy = line.slice(0, 2);
        const raw = line.slice(3);
        const name = raw.includes(' -> ') ? raw.split(' -> ').at(-1) : raw;
        const conflict = xy.includes('U') || xy === 'AA' || xy === 'DD';
        const kind = conflict ? 'conflict' : xy === '??' ? 'untracked'
          : xy[0] !== ' ' && xy[0] !== '?' ? 'staged' : 'modified';
        const label = kind === 'conflict' ? '冲突' : kind === 'untracked' ? '未跟踪'
          : kind === 'staged' ? '已暂存' : '已修改';
        return { name, kind, label };
      });
      const count = kind => files.filter(file => file.kind === kind).length;
      return { branch: (branch || 'HEAD').trim(), unborn, files,
        staged: count('staged'), modified: count('modified'),
        untracked: count('untracked'), conflicts: count('conflict') };
    }
    function parentOf(remote) {
      if (!remote || remote === '/') return '/';
      return remote.replace(/\/+$/, '').replace(/\/[^/]*$/, '') || '/';
    }
    function joinRemote(base, name) { return (base === '/' ? '' : base.replace(/\/+$/, '')) + '/' + name; }
    // The SSH Config picker populates ordinary editable fields once. Persist the
    // resolved HostName plus a separate alias so ProxyCommand still matches.
    const blankHost = { label: '', host: '', sshAlias: '', port: '', user: '', identityFile: '', useAgent: true };
    function HostModal({ value, aliases = [], onClose, onSave, busy }) {
      const [form, setForm] = useState(() => value ? {
        label: value.label || '', host: value.host || '', sshAlias: value.sshAlias || '',
        port: value.port == null ? '' : String(value.port), user: value.user || '',
        identityFile: value.identityFile || '', useAgent: value.useAgent !== false
      } : { ...blankHost });
      const [resolving, setResolving] = useState(false);
      const [configError, setConfigError] = useState('');
      const [missingKey, setMissingKey] = useState('');
      const request = React.useRef(0);
      function set(name, data) { setForm(old => ({ ...old, [name]: data })); }
      async function selectAlias(alias) {
        if (!alias) {
          ++request.current;
          setResolving(false); setConfigError(''); setMissingKey('');
          setForm(old => ({ ...old, sshAlias: '' }));
          return;
        }
        const id = ++request.current;
        setConfigError(''); setMissingKey(''); setResolving(true);
        setForm(old => ({ ...old, sshAlias: alias, label: old.label && old.label !== old.sshAlias ? old.label : alias }));
        try {
          const result = await api('/config/resolve?alias=' + encodeURIComponent(alias));
          if (id !== request.current) return;
          const cfg = result.effective;
          if (!cfg?.matchedHostConfig) throw Error('SSH Config 中没有该主机的有效配置');
          setForm(old => ({
            ...old, sshAlias: alias,
            label: old.label && old.label !== old.sshAlias ? old.label : alias,
            host: cfg.hostName || alias, user: cfg.user || '',
            port: String(cfg.port || 22), identityFile: cfg.identityFiles?.[0] || '',
          }));
          setMissingKey((cfg.missingIdentityFiles || [])[0] || '');
        } catch (err) {
          if (id === request.current) setConfigError(err.message || String(err));
        } finally {
          if (id === request.current) setResolving(false);
        }
      }
      // The quick-import chips preselect an alias. Resolve its SSH Config
      // immediately on modal mount, just as the picker onChange does.
      // Saved-host edits must preserve the stored fields until explicitly changed.
      useEffect(() => {
        if (!value?.id && value?.useSshConfig && value?.sshAlias) {
          void selectAlias(value.sshAlias);
        }
        // Ignore late network responses after the modal closes or changes host.
        return () => { ++request.current; };
      }, [value?.id, value?.useSshConfig, value?.sshAlias]);

      function field(name, label, placeholder, opts = {}) {
        return h('label', { className: 'rss-field', key: name },
          h('span', null, label),
          h('input', { value: form[name] || '', placeholder, disabled: !!busy || resolving,
            onChange: e => { set(name, e.target.value); if (name === 'identityFile') setMissingKey(''); }, ...opts }));
      }
      const onSubmit = e => {
        e.preventDefault();
        const alias = form.sshAlias.trim();
        const payload = {
          label: form.label.trim() || alias || form.host.trim(),
          host: form.host.trim(),
          useSshConfig: !!alias, useAgent: form.useAgent,
          ...(alias ? { sshAlias: alias } : value?.id ? { sshAlias: null } : {}),
          ...(value?.id ? { port: null, user: null, identityFile: null } : {}),
          ...(form.port.trim() ? { port: Number(form.port) } : {}),
          ...(form.user.trim() ? { user: form.user.trim() } : {}),
          ...(form.identityFile.trim() ? { identityFile: form.identityFile.trim() } : {}),
        };
        onSave(payload);
      };
      return h('div', { className: 'rss-modal-backdrop', onMouseDown: e => e.target === e.currentTarget && onClose() },
        h('form', { className: 'rss-modal', onSubmit },
          h('div', { className: 'rss-modal-top' },
            h('div', null, h('h2', null, value?.id ? '编辑 SSH 主机' : '添加 SSH 主机'),
              h('p', null, '选择已有主机自动填入参数，也可以手动编辑。')),
            h(Button, { icon: 'x', small: true, onClick: onClose, title: '关闭' })),
          aliases.length > 0 && h('label', { className: 'rss-field rss-alias-picker' },
            h('span', null, '从 ~/.ssh/config 导入（可选）'),
            h('select', { value: aliases.includes(form.sshAlias) ? form.sshAlias : '',
              onChange: e => selectAlias(e.target.value), disabled: !!busy || resolving },
              h('option', { value: '' }, '选择 SSH 主机…'),
              aliases.map(alias => h('option', { value: alias, key: alias }, alias)))),
          resolving && h('p', { className: 'rss-hint', role: 'status' }, '正在读取 SSH 配置…'),
          configError && h('p', { className: 'rss-config-warning', role: 'alert' }, configError),
          field('label', '显示名称', '例如：开发服务器'),
          field('host', '主机地址 / HostName', 'IP 地址或域名', { required: true, autoFocus: !value?.host }),
          h('div', { className: 'rss-form-columns' },
            field('user', '用户名', '例如：developer', { required: true }),
            field('port', 'SSH 端口', '22', { type: 'number', min: 1, max: 65535, required: true })),
          field('identityFile', '私钥路径（可选）', '~/.ssh/id_ed25519'),
          missingKey && h('p', { className: 'rss-config-warning', role: 'alert' },
            '本机找不到这个私钥：' + missingKey + '。请确认路径在运行 DSH 的设备上存在。'),
          h('label', { className: 'rss-checkbox-line' },
            h('input', { type: 'checkbox', checked: form.useAgent, onChange: e => set('useAgent', e.target.checked) }),
            '允许 ssh-agent'),
          h('p', { className: 'rss-hint' }, '仅保存密钥文件路径；首次连接时仍需验证服务器指纹。'),
          h('div', { className: 'rss-modal-actions' },
            h(Button, { onClick: onClose }, '取消'),
            h('button', { type: 'submit', className: 'rss-btn rss-primary',
              disabled: !!busy || resolving || !!configError },
              busy ? '保存中…' : '保存主机'))));
    }
    function TrustModal({ probe, onClose, onConfirm, busy }) {
      const fingerprint = String(probe?.details?.fingerprint || '');
      const [typed, setTyped] = useState('');
      const [verified, setVerified] = useState(false);
      return h('div', { className: 'rss-modal-backdrop' }, h('div', { className: 'rss-modal rss-trust-dialog', role: 'dialog', 'aria-modal': true },
        h('div', { className: 'rss-modal-top' }, h('div', null, h('h2', null, '验证服务器身份'),
          h('p', null, '这是首次信任流程，必须从可信渠道核实指纹。')), h(Button, { icon: 'x', small: true, onClick: onClose })),
        h('div', { className: 'rss-notice rss-warn' }, h(Icon, { name: 'alert' }),
          h('span', null, '不要只根据此窗口显示的指纹直接确认。请在服务器控制台或联系管理员核对。')),
        h('div', { className: 'rss-fingerprint' }, h('span', null, 'ED25519 / SSH 主机密钥 SHA256 指纹'),
          h('code', null, fingerprint || '无法读取主机指纹')),
        h('label', { className: 'rss-field' }, h('span', null, '重新输入完整 SHA256 指纹'),
          h('input', { value: typed, placeholder: 'SHA256:…', onChange: e => setTyped(e.target.value), spellCheck: false })),
        h('label', { className: 'rss-checkbox-line' }, h('input', { type: 'checkbox', checked: verified, onChange: e => setVerified(e.target.checked) }),
          '我已通过独立可信渠道核对指纹'),
        h('div', { className: 'rss-modal-actions' }, h(Button, { onClick: onClose }, '取消'),
          h(Button, { variant: 'primary', disabled: busy || !verified || typed.trim() !== fingerprint,
            onClick: () => onConfirm(fingerprint) }, busy ? '正在校验…' : '信任并连接'))));
    }
    // Mounted directly in the DSH Settings section, not in a global overlay.
    function RemoteSSHSettings({ createWorkspace }) {
      const [state, setState] = useState({ hosts: [], effective: {}, statuses: [], sessions: [], aliases: [], recent: [] });
      const [selected, setSelected] = useState('');
      const [filter, setFilter] = useState('');
      const [browse, setBrowse] = useState(null);
      const [dir, setDir] = useState('~');
      const [tab, setTab] = useState('files');
      const [modal, setModal] = useState(null);
      const [probe, setProbe] = useState(null);
      const [trust, setTrust] = useState(false);
      const [busy, setBusy] = useState('');
      const [error, setError] = useState('');
      const [success, setSuccess] = useState('');
      const [buildWarning, setBuildWarning] = useState('');
      const [gitSnapshot, setGitSnapshot] = useState(null);
      const [gitLoading, setGitLoading] = useState(false);
      const [loading, setLoading] = useState(false);
      const [recentExpanded, setRecentExpanded] = useState(false);
      const currentHost = state.hosts.find(host => host.id === selected);
      const status = state.statuses.find(item => item.id === selected);
      const refresh = useCallback(async () => {
        try {
          const next = await api('/state');
          setState(next);
          setBuildWarning(buildWarningForState(next));
          setSelected(old => next.hosts.find(item => item.id === old)?.id || next.hosts[0]?.id || '');
        } catch (e) { setError(e.message); }
      }, []);
      const run = async (name, fn, msg) => {
        setBusy(name); setError(''); setSuccess('');
        try { const value = await fn(); if (msg) setSuccess(msg); return value; }
        catch (e) { setError(e.message); return null; }
        finally { setBusy(''); }
      };
      const loadDir = useCallback(async (host, value) => {
        if (!host) return;
        setLoading(true); setError('');
        try {
          const listing = await api('/browse?host=' + encodeURIComponent(host) + '&path=' + encodeURIComponent(value));
          setBrowse(listing); setDir(listing.path); setGitSnapshot(null);
        } catch (e) { setBrowse(null); setDir(value); setError(e.message); }
        finally { setLoading(false); }
      }, []);
      useEffect(() => { refresh(); }, [refresh]);
      useEffect(() => { const tick = setInterval(refresh, 5000); return () => clearInterval(tick); }, [refresh]);
      const hosts = state.hosts.filter(item => (item.label + ' ' + item.host).toLowerCase().includes(filter.toLowerCase()));
      const stateLabel = status?.state === 'ready' ? '已连接' : status?.state === 'failed' ? '连接失败' : status?.state === 'connecting' ? '连接中' : '未连接';
      const statusClass = status?.state === 'ready' ? 'rss-online' : status?.state === 'failed' ? 'rss-failed' : 'rss-idle';
      const gitView = gitSnapshot?.isRepository ? gitPresentation(gitSnapshot) : null;
      const test = async () => {
        const result = await run('test', () => api('/test', { host: selected }));
        if (!result) return;
        setProbe(result.probe);
        if (result.probe.ok) { setSuccess('SSH 与远程 Shell 连接已验证'); loadDir(selected, dir); }
        else if (result.probe.code === 'SSH_HOST_KEY_UNKNOWN') { setTrust(true); }
        else setError(result.probe.message || result.probe.code || '连接失败');
        refresh();
      };
      const saveHost = async form => {
        const result = await run('save', () => api(modal === 'new' || !modal?.id ? '/host/add' : '/host/update',
          modal === 'new' || !modal?.id ? form : { ...form, id: modal.id }), '主机配置已保存');
        if (result) { setSelected(result.host.id); setBrowse(null); setDir('~'); setModal(null); refresh(); }
      };
      // Adding a workspace is NOT a mutation of an arbitrary live Agent.
      // DSH manages the workspace/project and creates sessions normally.
      const openWorkspace = async () => {
        if (!selected || !dir) return;
        const prepared = await run('prepare', () => api('/workspace/prepare', { host: selected, path: dir }));
        if (!prepared) return;
        try {
          if (!prepared.registered) {
            if (typeof createWorkspace !== 'function') throw Error('DSH 工作区注册服务不可用；请从「新建项目 → 源文件夹」选择远程目录。');
            await createWorkspace(prepared.localPath);
          }
          setSuccess('已添加到 DSH 工作区：' + prepared.title + '。现在可从工作区列表中创建或打开会话。');
          refresh();
        } catch (e) { setError('添加工作区失败：' + (e.message || String(e))); }
      };
      // Read-only Git overview is resolved exclusively on the Linux host.
      // It does not need a local .git directory or an installed Windows Git.
      const loadGit = async () => {
        if (!selected || !dir) return;
        const host = selected, directory = browse?.path || dir;
        setGitLoading(true); setGitSnapshot(null);
        try {
          const result = await api('/git/overview', { host, path: directory, limit: 20 });
          setGitSnapshot(result);
        } catch (e) {
          setGitSnapshot({ error: e.message || String(e) });
        } finally {
          setGitLoading(false);
        }
      };
      return h('div', { className: 'rss-settings-container' },
        h('div', { className: 'rss-app', role: 'region', 'aria-label': 'Remote SSH 设置与远程工作区' },
          h('header', { className: 'rss-topbar' },
            h('div', { className: 'rss-topbar-title' },
              h('h2', null, 'Remote SSH'),
              h('p', null, '管理服务器连接，在远程目录中工作')),
            h(Button, { icon: 'refresh', small: true, onClick: refresh, title: '刷新连接状态', className: 'rss-refresh' })),
          (error || success || buildWarning) && h('div', { className: 'rss-feedback', role: 'status', 'aria-live': 'polite' },
            buildWarning && h('div', { className: 'rss-notice rss-warn' }, h(Icon, { name: 'alert', size: 16 }),
              h('span', null, buildWarning)),
            error && h('div', { className: 'rss-notice rss-error' }, h(Icon, { name: 'alert', size: 16 }),
              h('span', null, error), h('button', { type: 'button', 'aria-label': '关闭错误', onClick: () => setError('') }, '×')),
            success && h('div', { className: 'rss-notice rss-success' }, h(Icon, { name: 'check', size: 16 }),
              h('span', null, success), h('button', { type: 'button', 'aria-label': '关闭提示', onClick: () => setSuccess('') }, '×'))),
          h('section', { className: 'rss-hosts', 'aria-label': 'SSH 主机列表' },
            h('div', { className: 'rss-section-title' },
              h('div', { className: 'rss-section-title-copy' }, h('strong', null, 'SSH 主机'),
                h('span', null, state.hosts.length + ' 台已保存')),
              h(Button, { icon: 'plus', onClick: () => setModal('new'), className: 'rss-add-host' }, '添加主机')),
            state.hosts.length > 4 && h('div', { className: 'rss-search' }, h(Icon, { name: 'search', size: 15 }),
              h('input', { value: filter, placeholder: '搜索主机名或地址', 'aria-label': '搜索 SSH 主机', onChange: e => setFilter(e.target.value) })),
            state.hosts.length > 0 ?
              h('div', { className: 'rss-host-list' }, hosts.map(item => {
                const stat = state.statuses.find(it => it.id === item.id);
                return h('button', { key: item.id, type: 'button', className: 'rss-host ' + (selected === item.id ? 'rss-selected' : ''),
                    'aria-pressed': selected === item.id,
                    onClick: () => { if (selected !== item.id) { setSelected(item.id); setBrowse(null); setDir('~'); setProbe(null); setTab('files'); } } },
                  h('span', { className: 'rss-host-icon' }, h(Icon, { name: 'server', size: 16 })),
                  h('span', { className: 'rss-host-text' }, h('strong', null, item.label || item.host),
                    h('small', null, (stat?.user || item.user || 'ssh') + '@' + (stat?.hostName || item.host) + ':' + (stat?.port || item.port || 22))),
                  h('span', { className: 'rss-dot ' + (stat?.state === 'ready' ? 'rss-dot-green' : ''),
                    title: stat?.state === 'ready' ? '已连接' : '未连接' }));
              }), hosts.length === 0 && h('p', { className: 'rss-empty-side' }, '没有匹配的主机')) :
              h('div', { className: 'rss-empty-hosts' },
                h('div', { className: 'rss-empty-icon' }, h(Icon, { name: 'server', size: 21 })),
                h('div', null, h('strong', null, '还没有 SSH 主机'),
                  h('p', null, '添加远程服务器后，可浏览其目录并连接 Agent。'))),
            state.aliases.some(alias => !state.hosts.some(host => (host.sshAlias || host.host) === alias)) &&
              h('details', { className: 'rss-disclosure' },
                h('summary', null, '从 ~/.ssh/config 导入', h(Icon, { name: 'chevron', size: 14 })),
                h('div', { className: 'rss-alias-grid' },
                  state.aliases.filter(alias => !state.hosts.some(host => (host.sshAlias || host.host) === alias)).slice(0, 12).map(alias =>
                    h('button', { type: 'button', key: alias, onClick: () => setModal({ label: alias, host: alias, sshAlias: alias, useSshConfig: true }) },
                      h(Icon, { name: 'plus', size: 13 }), alias))))),
          currentHost && h('section', { className: 'rss-main', 'aria-label': '当前 SSH 主机' },
            h('div', { className: 'rss-connection-head' },
              h('div', { className: 'rss-connection-title' },
                h('h3', null, currentHost.label || currentHost.host),
                h('span', { className: 'rss-status ' + statusClass },
                  h('span', { className: 'rss-dot ' + (status?.state === 'ready' ? 'rss-dot-green' : '') }), stateLabel)),
              h('div', { className: 'rss-connection-actions' },
                h(Button, { icon: 'refresh', onClick: test, disabled: !!busy, className: 'rss-connect-button' },
                  busy === 'test' ? '连接中…' : '测试连接'),
                h(Button, { icon: 'edit', small: true, title: '编辑主机', onClick: () => setModal(currentHost) }),
                h(Button, { icon: 'trash', small: true, title: '删除主机', className: 'rss-delete', onClick: async () => {
                  if (!window.confirm('确定删除主机「' + currentHost.label + '」及其保存的工作区记录？')) return;
                  const r = await run('remove', () => api('/host/remove', { id: selected }), '已删除主机');
                  if (r) { setSelected(''); setBrowse(null); refresh(); }
                } }))),
            h('div', { className: 'rss-host-address' },
              (status?.user || currentHost.user || 'ssh') + '@' + (status?.hostName || currentHost.host) + ':' + (status?.port || currentHost.port || 22)),
            h('div', { className: 'rss-tabs', role: 'tablist', 'aria-label': '远程 SSH 工具' },
              [['files', '文件浏览', 'folder'], ['git', 'Git 状态', 'clock'], ['info', '连接信息', 'shield']].map(([id, label, glyph]) =>
                h('button', { key: id, role: 'tab', type: 'button', 'aria-selected': tab === id,
                    className: 'rss-tab ' + (tab === id ? 'rss-tab-active' : ''),
                    onClick: () => { setTab(id); if (id === 'git') void loadGit(); } },
                  h(Icon, { name: glyph, size: 15 }), label))),
            tab === 'files' && h('div', { className: 'rss-files-tab', role: 'tabpanel' },
              h('div', { className: 'rss-pathbar' },
                h(Button, { small: true, icon: 'home', title: '远程 Home 目录', onClick: () => loadDir(selected, '~') }),
                h(Button, { small: true, icon: 'back', title: '上一级', disabled: dir === '/', onClick: () => loadDir(selected, parentOf(dir)) }),
                h('form', { className: 'rss-path-form', onSubmit: e => { e.preventDefault(); loadDir(selected, dir); } },
                  h('input', { 'aria-label': '远程路径', value: dir, onChange: e => setDir(e.target.value), spellCheck: false, placeholder: '/home/user/project' }),
                  h('button', { title: '跳转目录', type: 'submit', 'aria-label': '跳转目录' }, h(Icon, { name: 'arrow', size: 16 }))),
                h(Button, { icon: 'refresh', small: true, onClick: () => loadDir(selected, dir), disabled: loading, title: '刷新远程目录' })),
              h('div', { className: 'rss-filelist' }, loading ? h('div', { className: 'rss-loading' }, '正在读取目录…') : !browse ?
                h('div', { className: 'rss-folder-intro' },
                  h('div', { className: 'rss-empty-icon' }, h(Icon, { name: 'folder', size: 21 })),
                  h('strong', null, '选择远程目录'),
                  h('p', null, '可浏览服务器目录，或在上方直接输入路径。'),
                  h(Button, { icon: 'folder', onClick: () => loadDir(selected, dir) }, '浏览目录')) :
                h(React.Fragment, null,
                  h('div', { className: 'rss-filelist-heading' }, h('span', null, browse.path), h('span', null, browse.entries.length + ' 项')),
                  browse.entries.length === 0 && h('div', { className: 'rss-loading' }, '这个目录是空的'),
                  browse.entries.map(entry => h('button', { key: entry.name, type: 'button', className: 'rss-file-row',
                      disabled: entry.type !== 'directory', title: entry.name,
                      onClick: () => entry.type === 'directory' && loadDir(selected, joinRemote(browse.path, entry.name)) },
                    h(Icon, { name: entry.type === 'directory' ? 'folder' : 'file', size: 15 }),
                    h('span', null, entry.name),
                    entry.type === 'directory' && h(Icon, { name: 'chevron', size: 13 }))),
                  browse.truncated && h('p', { className: 'rss-hint rss-truncated' }, '目录过大，只显示前 1000 项'))),
              h('div', { className: 'rss-workspace-actions' },
                h('div', null, h('strong', null, '添加为 DSH 工作区'),
                  h('p', null, '添加后在 DSH 左侧工作区中打开，Agent 文件与命令会自动使用此远程目录。')),
                h(Button, { variant: 'primary', icon: 'arrow', disabled: !!busy || loading || !browse,
                  onClick: openWorkspace }, busy === 'prepare' ? '正在添加…' : '添加此文件夹'))),
            tab === 'git' && h('div', { className: 'rss-git-tab', role: 'tabpanel' },
              h('div', { className: 'rss-git-toolbar' },
                h('div', null, h('strong', null, 'Git 工作区'), h('p', null, '直接读取远程 Linux 仓库')),
                h(Button, { icon: 'refresh', small: true, disabled: gitLoading || !selected,
                  title: '刷新 Git 状态', className: 'rss-git-refresh', onClick: loadGit })),
              gitLoading ? h('div', { className: 'rss-git-blank', role: 'status' }, '正在检查远程仓库…')
                : gitSnapshot?.error ? h('p', { className: 'rss-git-error', role: 'alert' }, gitSnapshot.error)
                : !gitSnapshot ? h('div', { className: 'rss-git-blank' }, '选择目录后查看 Git 状态')
                : !gitSnapshot.isRepository ? h('div', { className: 'rss-git-blank' }, '当前目录不是 Git 仓库')
                : h(React.Fragment, null,
                    h('div', { className: 'rss-git-overview' },
                      h('div', { className: 'rss-git-branch' },
                        h(Icon, { name: 'branch', size: 15 }),
                        h('span', { title: gitView.branch }, gitView.branch),
                        gitView.unborn && h('small', null, '尚无提交')),
                      h('div', { className: 'rss-git-metrics' },
                        h('span', { className: 'rss-git-metric' }, gitView.files.length + ' 个变更'),
                        gitView.untracked > 0 && h('span', { className: 'rss-git-metric rss-git-untracked' }, gitView.untracked + ' 未跟踪'),
                        gitView.modified > 0 && h('span', { className: 'rss-git-metric rss-git-modified' }, gitView.modified + ' 未暂存'),
                        gitView.staged > 0 && h('span', { className: 'rss-git-metric rss-git-staged' }, gitView.staged + ' 已暂存'),
                        gitView.conflicts > 0 && h('span', { className: 'rss-git-metric rss-git-conflict' }, gitView.conflicts + ' 冲突'))),
                    h('div', { className: 'rss-git-section-title' },
                      h('strong', null, '文件变更'), h('span', null, gitView.files.length + ' 个文件')),
                    gitView.files.length
                      ? h('div', { className: 'rss-git-files', role: 'list' },
                          gitView.files.map((file, i) =>
                            h('div', { key: i + ':' + file.name, className: 'rss-git-file', role: 'listitem', title: file.name },
                              h('span', { className: 'rss-git-file-icon' }, h(Icon, { name: 'file', size: 15 })),
                              h('span', { className: 'rss-git-file-name' }, file.name),
                              h('span', { className: 'rss-git-file-badge rss-git-' + file.kind }, file.label))))
                      : h('div', { className: 'rss-git-clean' }, h(Icon, { name: 'check', size: 17 }), '工作区干净，没有文件变更'),
                    (gitSnapshot.diffStat || gitSnapshot.stagedDiffStat) &&
                      h('details', { className: 'rss-git-details' },
                        h('summary', null, h(Icon, { name: 'chevron', size: 14 }), 'Diff 统计'),
                        gitSnapshot.diffStat && h('div', null,
                          h('span', null, '未暂存改动'), h('pre', null, gitSnapshot.diffStat)),
                        gitSnapshot.stagedDiffStat && h('div', null,
                          h('span', null, '已暂存改动'), h('pre', null, gitSnapshot.stagedDiffStat))),
                    h('div', { className: 'rss-git-section-title rss-git-history-title' },
                      h('strong', null, '最近提交'),
                      h('span', null, (gitSnapshot.history || []).length + ' 条')),
                    (gitSnapshot.history || []).length
                      ? h('div', { className: 'rss-git-history' },
                          gitSnapshot.history.slice(0, 8).map(entry =>
                            h('div', { className: 'rss-git-commit', key: entry.hash + ':' + entry.date },
                              h('span', { className: 'rss-git-commit-subject', title: entry.subject }, entry.subject),
                              h('code', null, entry.hash), h('time', null, entry.date))))
                      : h('p', { className: 'rss-git-history-empty' }, '此仓库还没有提交记录'),
                    h('p', { className: 'rss-git-footnote' },
                      '会话右侧的「变更请求」用于 Pull Request，并非未提交文件列表。'))),
            tab === 'info' && h('div', { className: 'rss-info-tab', role: 'tabpanel' },
              [['主机地址', status?.hostName || currentHost.host], ['用户', status?.user || currentHost.user || 'SSH Config / 默认'],
                ['SSH 端口', status?.port || currentHost.port || 22], ['身份认证', (state.effective?.[selected]?.identityFiles || [])[0] || 'SSH Agent / 默认密钥'],
                ['连接代理', state.effective?.[selected]?.proxyCommand ? 'cloudflared (Cloudflare Access)' : '直连'],
                ['已验证指纹', status?.trustedFingerprint || '尚未连接或未知'],
                ['重连次数', status?.reconnectCount || 0]].map(([key, value]) =>
                h('div', { key, className: 'rss-info-row' }, h('span', null, key), h('code', null, String(value))))),
            h('section', { className: 'rss-recent-wrap', 'aria-label': '最近使用的远程目录' },
              h('div', { className: 'rss-recent-heading' },
                h('button', { type: 'button', className: 'rss-recent-toggle',
                    'aria-expanded': recentExpanded, onClick: () => setRecentExpanded(value => !value) },
                  h('span', null, '最近使用的远程目录'),
                  h(Icon, { name: 'chevron', size: 14, className: recentExpanded ? 'rss-chevron-open' : '' })),
                h('button', { type: 'button', className: 'rss-recent-clear',
                    disabled: !!busy || state.recent.length === 0,
                    title: '仅清空最近使用记录，不会删除工作区或服务器文件',
                    onClick: async () => {
                      if (!window.confirm('清空全部最近使用的远程目录记录？\n不会删除已经创建的 DSH 工作区或服务器文件。')) return;
                      const result = await run('recent-clear', () => api('/recent/clear', { confirmed: true }), '最近使用记录已清空');
                      if (result) await refresh();
                    } },
                  h(Icon, { name: 'trash', size: 13 }), '清空历史')),
              recentExpanded && h('div', { className: 'rss-recent-items' },
                state.recent.length === 0
                  ? h('p', { className: 'rss-recent-empty' }, '暂无最近使用记录')
                  : state.recent.slice(0, 7).map((entry, i) =>
                    h('button', { type: 'button', key: entry.connectionId + ':' + entry.remoteRoot,
                        className: 'rss-recent', title: entry.remoteRoot,
                        onClick: () => { setSelected(entry.connectionId); setDir(entry.remoteRoot);
                          loadDir(entry.connectionId, entry.remoteRoot); setTab('files'); } },
                      h(Icon, { name: 'folder', size: 14 }), h('span', null, entry.remoteRoot)))))),
        ),
        modal && h(HostModal, { key: modal === 'new' ? 'new' : modal.id || modal.sshAlias || 'alias', value: modal === 'new' ? null : modal,
          busy: busy === 'save', aliases: state.aliases, onClose: () => setModal(null), onSave: saveHost }),
        trust && probe && h(TrustModal, { probe, busy: busy === 'trust', onClose: () => setTrust(false),
          onConfirm: async fingerprint => {
            const result = await run('trust', () => api('/trust', { host: selected, fingerprint, confirmed: true }), '已校验并信任 SSH 服务器身份');
            if (result) { setTrust(false); refresh(); loadDir(selected, '~'); }
          } }));
    }

    /**
     * Native DSH new-project source-folder flow. The parent owns the modal
     * and project creation: we only return a validated REAL local placeholder
     * to onPicked. DSH then creates/selects the project as usual.
     *
     * Both official slots are covered; no direct Agent mutation is needed.
     */
    function RemoteProjectDirectoryFlow(props) {
      const { open, busy, onPicked, onCancel, onError, pickDirectory, listLocalDirectory, createLocalDirectory } = props;
      const [mode, setMode] = useState('remote');
      const [hosts, setHosts] = useState([]);
      const [hostId, setHostId] = useState('');
      const [currentPath, setCurrentPath] = useState('~');
      const [listing, setListing] = useState(null);
      const [loading, setLoading] = useState(false);
      const [picking, setPicking] = useState(false);
      const [localBrowse, setLocalBrowse] = useState(false);
      const [localListing, setLocalListing] = useState(null);
      const [localPath, setLocalPath] = useState('');
      const [localLoading, setLocalLoading] = useState(false);
      const [localShowHidden, setLocalShowHidden] = useState(false);
      const [localFolderName, setLocalFolderName] = useState('');
      const [localCreating, setLocalCreating] = useState(false);
      const [error, setError] = useState('');
      const requestId = React.useRef(0);
      const localRequestId = React.useRef(0);
      const reported = React.useRef(false);
      useEffect(() => {
        if (!open) return;
        let disposed = false;
        reported.current = false;
        setError(''); setListing(null); setHostId(''); setLoading(true);
        setLocalBrowse(false); setLocalListing(null); setLocalPath('');
        setLocalFolderName(''); setLocalShowHidden(false);
        api('/state').then(state => {
          if (disposed) return;
          const list = state.hosts || [];
          setHosts(list); setLoading(false);
          // The SSH plugin's picker is opened for remote workspaces; local remains one click away.
          setMode('remote');
        }).catch(e => {
          if (disposed) return;
          setError(e.message || String(e)); setLoading(false);
        });
        return () => { disposed = true; ++requestId.current; ++localRequestId.current; };
      }, [open]);
      async function browse(host, remotePath) {
        if (!host) return;
        const id = ++requestId.current;
        setError(''); setLoading(true); setCurrentPath(remotePath);
        try {
          const result = await api('/browse?host=' + encodeURIComponent(host) + '&path=' + encodeURIComponent(remotePath));
          if (requestId.current !== id) return;
          setListing(result); setCurrentPath(result.path);
        } catch (e) {
          if (requestId.current !== id) return;
          setListing(null);
          setError((e.message || String(e)) + '。若是首次连接，请先在「设置 → Remote SSH」确认服务器指纹。');
        } finally { if (requestId.current === id) setLoading(false); }
      }
      function chooseHost(id) {
        setHostId(id); setListing(null); setCurrentPath('~');
        if (id) browse(id, '~');
      }
      async function chooseRemote() {
        if (reported.current || busy || picking || !hostId || !listing) return;
        setPicking(true); setError('');
        try {
          const result = await api('/workspace/prepare', { host: hostId, path: listing.path });
          if (!result.localPath) throw Error('无法生成 DSH 本地工作区占位目录');
          if (reported.current) return;
          reported.current = true;
          onPicked(result.localPath);
        } catch (e) {
          setError(e.message || String(e));
        } finally { setPicking(false); }
      }
      // The DSH directory picker has mutually exclusive native/browse
      // capabilities. Web/headless Hosts cannot launch a native OS chooser.
      // In that case keep the user's project flow open and browse the Host FS.
      async function browseLocal(target) {
        const id = ++localRequestId.current;
        setLocalLoading(true); setLocalListing(null); setError('');
        try {
          if (typeof listLocalDirectory !== 'function') {
            throw Error('DSH Web 未提供目录浏览接口；请检查 DSH Host 的目录选择器配置。');
          }
          const result = await listLocalDirectory(target || undefined);
          if (localRequestId.current !== id || reported.current) return;
          if (!result || typeof result.path !== 'string' || !Array.isArray(result.entries)) {
            throw Error('DSH Web 返回了无效的目录列表');
          }
          setLocalListing(result); setLocalPath(result.path);
        } catch (e) {
          if (localRequestId.current !== id || reported.current) return;
          setError(e.message || String(e));
        } finally {
          if (localRequestId.current === id) setLocalLoading(false);
        }
      }
      async function chooseLocal() {
        if (reported.current || busy || picking) return;
        if (localBrowse) {
          if (!localListing || localLoading || localCreating || localPath !== localListing.path) return;
          reported.current = true;
          onPicked(localListing.path);
          return;
        }
        setPicking(true); setError('');
        try {
          // Preserve the Desktop native picker where it actually exists.
          const picked = await pickDirectory();
          if (reported.current) return;
          reported.current = true;
          if (picked == null) onCancel();
          else onPicked(picked);
        } catch (e) {
          if (reported.current) return;
          const message = e?.message || String(e);
          if (/needs the native capability|composed picker serves ["']browse["']|directory-picker\/unavailable/i.test(message)) {
            setLocalBrowse(true);
            await browseLocal();
          } else if (typeof onError === 'function') {
            reported.current = true; onError(message);
          } else setError(message);
        } finally { setPicking(false); }
      }
      async function createLocalFolder(event) {
        event.preventDefault();
        const name = localFolderName.trim();
        if (!name || !localListing || localCreating || localLoading) return;
        setLocalCreating(true); setError('');
        try {
          if (typeof createLocalDirectory !== 'function') throw Error('DSH Web 未提供新建文件夹功能');
          const created = await createLocalDirectory(localListing.path, name);
          setLocalFolderName('');
          await browseLocal(created);
        } catch (e) {
          setError(e.message || String(e));
        } finally { setLocalCreating(false); }
      }
      function cancel() {
        if (busy || picking || reported.current) return;
        reported.current = true; onCancel();
      }
      if (open === false) return null;
      return h('div', { className: 'rss-directory-backdrop', role: 'presentation',
        onMouseDown: e => { if (e.target === e.currentTarget) cancel(); } },
        h('div', { className: 'rss-directory-dialog', role: 'dialog', 'aria-modal': true,
          'aria-label': '选择工作区源文件夹', onKeyDown: e => { if (e.key === 'Escape') { e.stopPropagation(); cancel(); } } },
          h('div', { className: 'rss-directory-head' },
            h('div', null, h('h2', null, '选择工作区源文件夹'),
              h('p', null, '选择本地目录，或直接打开 SSH 服务器上的项目。')),
            h('button', { type: 'button', className: 'rss-directory-close', title: '关闭',
              disabled: !!busy || picking, onClick: cancel }, '×')),
          h('div', { className: 'rss-project-flow', role: 'region', 'aria-label': '选择项目源文件夹' },
        h('div', { className: 'rss-project-modes' },
          h('button', { type: 'button', className: mode === 'local' ? 'rss-project-active' : '',
            'aria-pressed': mode === 'local', onClick: () => setMode('local') }, '本地电脑'),
          h('button', { type: 'button', className: mode === 'remote' ? 'rss-project-active' : '',
            'aria-pressed': mode === 'remote', onClick: () => setMode('remote') }, '远程 SSH')),
        mode === 'local' ? (localBrowse
          ? h('div', { className: 'rss-project-remote' },
              h('p', { className: 'rss-project-hint' }, '浏览 DSH Host 上的目录（不是当前浏览器所在电脑）。'),
              h('div', { className: 'rss-project-path-row' },
                h('button', { type: 'button', className: 'rss-project-nav-button',
                  title: '上级目录', 'aria-label': '本地上级目录',
                  disabled: localLoading || !localListing?.crumbs?.at(-2),
                  onClick: () => browseLocal(localListing.crumbs.at(-2).path) },
                  h(Icon, { name: 'back', size: 17 })),
                h('form', { onSubmit: e => { e.preventDefault(); browseLocal(localPath); } },
                  h('input', { 'aria-label': 'DSH Host 目录', spellCheck: false, value: localPath,
                    onChange: e => setLocalPath(e.target.value), placeholder: '输入服务器上的绝对路径' }),
                  h('button', { type: 'submit', className: 'rss-project-nav-button',
                    'aria-label': '跳转本地目录', title: '跳转目录', disabled: localLoading },
                    h(Icon, { name: 'arrow', size: 16 }))),
                h('button', { type: 'button', className: 'rss-project-nav-button',
                  title: '刷新目录', 'aria-label': '刷新本地目录', disabled: localLoading,
                  onClick: () => browseLocal(localListing?.path || localPath) },
                  h(Icon, { name: 'refresh', size: 17 }))),
              h('div', { className: 'rss-project-dir-list', role: 'list' },
                localLoading ? h('p', { className: 'rss-project-hint' }, '读取目录中…') :
                !localListing ? h('p', { className: 'rss-project-hint' }, '无法读取目录，可在上方输入绝对路径。') :
                localListing.entries.filter(entry => localShowHidden || !entry.hidden).length === 0 ?
                  h('p', { className: 'rss-project-hint' }, '这里没有可显示的文件夹，可以直接选用当前目录。') :
                  localListing.entries.filter(entry => localShowHidden || !entry.hidden).map(entry =>
                    h('button', { type: 'button', key: entry.path,
                      title: entry.path, disabled: localLoading, onClick: () => browseLocal(entry.path) },
                      h(Icon, { name: 'folder', size: 15 }), h('span', null, entry.name),
                      h(Icon, { name: 'chevron', size: 14 })))),
              h('div', { className: 'rss-local-options' },
                h('label', { className: 'rss-local-hidden' },
                  h('input', { type: 'checkbox', checked: localShowHidden,
                    onChange: e => setLocalShowHidden(e.target.checked) }), '显示隐藏文件夹'),
                h('form', { className: 'rss-local-create', onSubmit: createLocalFolder },
                  h('input', { 'aria-label': '新文件夹名称', placeholder: '新文件夹名称', value: localFolderName,
                    disabled: !localListing || localCreating || localLoading,
                    onChange: e => setLocalFolderName(e.target.value) }),
                  h('button', { type: 'submit', className: 'rss-btn',
                    disabled: !localFolderName.trim() || !localListing || localCreating || localLoading },
                    localCreating ? '创建中…' : '新建'))),
              localListing && h('div', { className: 'rss-project-selected' },
                '选中的 Host 目录：', h('code', null, localListing.path)))
          : h('div', { className: 'rss-project-local' },
              h('p', null, '使用 DSH Host 上的文件夹创建项目。'),
              h('button', { type: 'button', className: 'rss-btn rss-primary',
                disabled: !!busy || picking, onClick: chooseLocal }, '选择本地文件夹…')))
          : h('div', { className: 'rss-project-remote' },
            h('label', { className: 'rss-project-label' }, 'SSH 主机',
              h('span', { className: 'rss-project-select-wrap' },
                h('select', { value: hostId, disabled: !!busy || picking, onChange: e => chooseHost(e.target.value) },
                  h('option', { value: '' }, '选择远程服务器…'),
                  hosts.map(host => h('option', { key: host.id, value: host.id }, host.label || host.host))),
                h('span', { className: 'rss-project-select-chevron', 'aria-hidden': true },
                  h(Icon, { name: 'chevron', size: 15 })))),
            !hosts.length && !loading && h('p', { className: 'rss-project-hint' }, '还没有服务器。请先在设置 → Remote SSH 添加主机。'),
            hostId && h('div', { className: 'rss-project-path-row' },
              h('button', { type: 'button', className: 'rss-project-nav-button',
                title: '上级目录', 'aria-label': '上级目录', disabled: loading,
                onClick: () => browse(hostId, parentOf(listing?.path || currentPath)) },
                h(Icon, { name: 'back', size: 17 })),
              h('form', { onSubmit: e => { e.preventDefault(); browse(hostId, currentPath); } },
                h('input', { 'aria-label': '远程源目录', spellCheck: false, value: currentPath,
                  onChange: e => setCurrentPath(e.target.value), placeholder: '/home/user/project' }),
                h('button', { type: 'submit', className: 'rss-project-nav-button',
                  'aria-label': '跳转目录', title: '跳转目录', disabled: loading },
                  h(Icon, { name: 'arrow', size: 16 }))),
              h('button', { type: 'button', className: 'rss-project-nav-button',
                title: '刷新目录', 'aria-label': '刷新目录', disabled: loading,
                onClick: () => browse(hostId, listing?.path || currentPath) },
                h(Icon, { name: 'refresh', size: 17 }))),
            hostId && h('div', { className: 'rss-project-dir-list', role: 'list' },
              loading ? h('p', { className: 'rss-project-hint' }, '读取目录中…') :
              !listing ? h('p', { className: 'rss-project-hint' }, '选择服务器以浏览远程文件夹。') :
              listing.entries.filter(entry => entry.type === 'directory').length === 0 ?
                h('p', { className: 'rss-project-hint' }, '这是一个空文件夹，可以直接选用。') :
                listing.entries.filter(entry => entry.type === 'directory').map(entry =>
                  h('button', { type: 'button', key: entry.name,
                    title: entry.name, onClick: () => browse(hostId, joinRemote(listing.path, entry.name)) },
                    h(Icon, { name: 'folder', size: 15 }), h('span', null, entry.name),
                    h(Icon, { name: 'chevron', size: 14 })))),
            hostId && listing && h('div', { className: 'rss-project-selected' },
              '选中的远程目录：', h('code', null, listing.path)),
          ),
        error && h('p', { className: 'rss-project-error', role: 'alert' }, error),
        h('div', { className: 'rss-project-footer' },
          h('button', { type: 'button', className: 'rss-btn', onClick: cancel, disabled: !!busy || picking }, '取消'),
          mode === 'local' && localBrowse && h('button', { type: 'button', className: 'rss-btn rss-primary',
            onClick: chooseLocal, disabled: !!busy || picking || localLoading || localCreating ||
              !localListing || localPath !== localListing.path }, '使用此本地文件夹'),
          mode === 'remote' && h('button', { type: 'button', className: 'rss-btn rss-primary',
            onClick: chooseRemote, disabled: !!busy || picking || loading || !listing || !hostId },
            picking ? '正在打开…' : '使用此远程文件夹')))));
    }


    // DSH's built-in right-sidebar terminal is now the SSH terminal surface.
    // The native terminalController invokes subprocess.spawnTerminal, which
    // the host plugin routes according to the current workspace's SSH cwd.
    // Do NOT create a second text-only SSH terminal dialog.


    /**
     * DSH's native xterm owns terminal input. Intercept copy/paste only while
     * keyboard focus is inside an actual terminal, never in chat or Settings.
     * Do not forward Ctrl+C when xterm owns a visible selection; otherwise
     * preserve Ctrl+C as SIGINT (the terminal's native behavior).
     *
     * xterm renders selection in .xterm-selection overlay elements. It also
     * handles browser copy/paste events, preserving bracketed-paste mode.
     */
    function installTerminalClipboard(root, doc, clipboard) {
      if (!root || typeof root.addEventListener !== 'function') return () => {};
      const onKey = event => {
        if (!event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
        if (event.defaultPrevented) return;
        const key = String(event.key || '').toLowerCase();
        if (key !== 'c' && key !== 'v') return;
        const element = event.target;
        const xterm = typeof element?.closest === 'function' ? element.closest('.xterm') : null;
        if (!xterm || !xterm.closest('[data-sidebar-terminal]')) return;
        const textarea = xterm.querySelector('.xterm-helper-textarea');
        if (!textarea || (element !== textarea && !xterm.contains(element))) return;

        if (key === 'c') {
          // xterm's selection is not a DOM Selection: window.getSelection()
          // is empty even when the user has highlighted terminal text.
          const selection = xterm.querySelector('.xterm-selection');
          if (!selection || !selection.children || selection.children.length === 0) return;
          event.preventDefault();
          event.stopImmediatePropagation();
          try {
            // Let the xterm copy handler populate the text/plain clipboard.
            const data = new root.DataTransfer();
            const synthetic = new root.ClipboardEvent('copy',
              { bubbles: true, cancelable: true, clipboardData: data });
            xterm.dispatchEvent(synthetic);
            const selectedText = data.getData('text/plain');
            if (selectedText && typeof clipboard?.writeText === 'function') {
              void clipboard.writeText(selectedText).catch(() => {
                // Electron builds may not grant Clipboard API write access.
                try { doc.execCommand?.('copy'); } catch { /* no permission */ }
              });
            } else {
              // Browser ClipboardEvent integration also works on older builds.
              doc.execCommand?.('copy');
            }
          } catch {
            try { doc.execCommand?.('copy'); } catch { /* no permission */ }
          }
          return;
        }
        // Ctrl+V is normal paste on Windows. Ctrl+Shift+V and other xterm
        // keyboard sequences remain native and untouched.
        if (typeof clipboard?.readText !== 'function') return;
        event.preventDefault();
        event.stopImmediatePropagation();
        void clipboard.readText().then(value => {
          // An asynchronous clipboard read must never paste into a newly
          // selected terminal tab or a chat field.
          if (typeof value !== 'string' || !value || !textarea.isConnected ||
              doc.activeElement !== textarea) return;
          const data = new root.DataTransfer();
          data.setData('text/plain', value);
          textarea.dispatchEvent(new root.ClipboardEvent('paste',
            { bubbles: true, cancelable: true, clipboardData: data }));
        }).catch(error => {
          console.warn('Remote SSH: terminal clipboard read denied; try Ctrl+Shift+V', error);
        });
      };
      root.addEventListener('keydown', onKey, true);
      return () => root.removeEventListener('keydown', onKey, true);
    }

        // Notebook rendering for DSH's workspace document preview. Everything is
    // rendered as React text/elements; untrusted notebook HTML, SVG and scripts are NOT run.
    const NOTEBOOK_LIMIT = 12 * 1024 * 1024;
    function notebookText(value) {
      return Array.isArray(value) ? value.filter(part => typeof part === 'string').join('') :
        typeof value === 'string' ? value : '';
    }
    function parseNotebook(value) {
      if (!value || typeof value !== 'object' || value.nbformat !== 4 ||
          !Array.isArray(value.cells) || value.cells.length > 2000) {
        throw Error('请选择符合 nbformat 4 规范的 Jupyter Notebook（最多 2000 个单元格）');
      }
      return value;
    }
    // Inline Markdown: code spans, **bold**/__bold__, *italic*/_italic_,
    // ***both***, ~~strike~~, [links](url) and backslash escapes. Emphasis is
    // recursive so "**bold with *italic***" keeps its inner formatting.
    const NB_ESCAPABLE = '\\`*_{}[]()#+-.!~>';
    const NB_LIST_ITEM = /^(\s*)([-*+]|\d{1,9}[.)])\s+(.*)$/;
    const NB_BLOCK_START = /^\s{0,3}(?:#{1,6}\s|>|`{3,}|~{3,}|(?:[-*+]|\d{1,9}[.)])\s)|^\s{0,3}([-*_])(?:\s*\1){2,}\s*$/;
    function notebookWordChar(ch) {
      return ch !== undefined && /[\p{L}\p{N}_]/u.test(ch);
    }
    function notebookEmphasis(source, start, depth) {
      const ch = source[start];
      if (ch !== '*' && ch !== '_' && ch !== '~') return null;
      let run = 1;
      while (source[start + run] === ch) run++;
      if (ch === '~' ? run !== 2 : run > 3) return null;
      const size = ch === '~' ? 2 : run;
      const open = source.slice(start, start + size);
      const afterOpen = source[start + size];
      if (afterOpen === undefined || /\s/.test(afterOpen)) return null;
      // CommonMark: intraword underscores (snake_case) are never emphasis.
      if (ch === '_' && notebookWordChar(source[start - 1])) return null;
      let i = start + size;
      while (i < source.length) {
        const close = source.indexOf(open, i);
        if (close === -1) return null;
        const before = source[close - 1];
        const after = source[close + size];
        const canClose = before !== undefined && !/\s/.test(before) &&
          (ch !== '_' || !notebookWordChar(after));
        if (canClose && close > start + size) {
          const inner = notebookInlineText(source.slice(start + size, close), depth + 1);
          const node = size === 3
            ? h('em', { key: start }, h('strong', { key: 'strong', }, inner))
            : open === '~~' ? h('del', { key: start }, inner)
              : size === 2 ? h('strong', { key: start }, inner)
                : h('em', { key: start }, inner);
          return { node, next: close + size };
        }
        i = close + 1;
      }
      return null;
    }
    function notebookInlineText(text, depth) {
      const source = typeof text === 'string' ? text : String(text == null ? '' : text);
      const level = depth || 0;
      if (level > 6) return [source];
      const result = [];
      let i = 0;
      while (i < source.length) {
        const rest = source.slice(i);
        const ch = rest[0];
        if (ch === '\\' && rest.length > 1 && NB_ESCAPABLE.includes(rest[1])) {
          result.push(rest[1]);
          i += 2;
          continue;
        }
        if (ch === '`') {
          const run = /^`+/.exec(rest)[0];
          const close = source.indexOf(run, i + run.length);
          if (close !== -1) {
            result.push(h('code', { key: 'code' + i }, source.slice(i + run.length, close).trim()));
            i = close + run.length;
            continue;
          }
        }
        if (ch === '[' || (ch === '!' && rest[1] === '[')) {
          // Links and images render their label as text only: previews must
          // never navigate or fetch remote resources.
          const link = /^!?\[([^\]\n]*)\]\(([^)\s]*)(?:\s+["'][^"'\n]*["'])?\)/.exec(rest);
          if (link) {
            result.push(...notebookInlineText(link[1] || link[2], level + 1));
            i += link[0].length;
            continue;
          }
        }
        if (ch === '*' || ch === '_' || ch === '~') {
          const emphasis = notebookEmphasis(source, i, level);
          if (emphasis) { result.push(emphasis.node); i = emphasis.next; continue; }
        }
        const special = /[\\`*_~[!]/.exec(source.slice(i + 1));
        const stop = special ? i + 1 + special.index : source.length;
        result.push(source.slice(i, stop));
        i = stop;
      }
      return result;
    }
    function notebookMarkdown(source) {
      const lines = String(source == null ? '' : source).split(/\r?\n/);
      const blocks = [];
      let i = 0;
      while (i < lines.length) {
        const line = lines[i];
        if (!line.trim()) { i++; continue; }
        const fence = /^\s{0,3}(`{3,}|~{3,})\s*[^`]*$/.exec(line);
        if (fence) {
          const marker = fence[1][0];
          const close = new RegExp('^\\s{0,3}' + marker + '{' + fence[1].length + ',}\\s*$');
          const body = [];
          i++;
          while (i < lines.length && !close.test(lines[i])) body.push(lines[i++]);
          if (i < lines.length) i++;
          blocks.push(h('pre', { key: blocks.length, className: 'rss-nb-md-code' }, body.join('\n')));
          continue;
        }
        const head = /^\s{0,3}(#{1,6})\s+(.*?)\s*$/.exec(line);
        if (head) {
          blocks.push(h('div', { key: blocks.length, className: 'rss-nb-heading rss-nb-h' + head[1].length },
            notebookInlineText(head[2].replace(/\s*#+\s*$/, ''))));
          i++;
          continue;
        }
        if (/^\s{0,3}([-*_])(?:\s*\1){2,}\s*$/.test(line)) {
          blocks.push(h('hr', { key: blocks.length }));
          i++;
          continue;
        }
        if (/^\s{0,3}>/.test(line)) {
          const quoted = [];
          while (i < lines.length && /^\s{0,3}>/.test(lines[i])) quoted.push(lines[i++].replace(/^\s{0,3}>\s?/, ''));
          blocks.push(h('blockquote', { key: blocks.length }, notebookMarkdown(quoted.join('\n'))));
          continue;
        }
        if (NB_LIST_ITEM.test(line)) {
          // One block per item, so every list entry keeps its own line, with
          // nesting depth, ordered numbers, task boxes and lazy continuation.
          while (i < lines.length && NB_LIST_ITEM.test(lines[i])) {
            const item = NB_LIST_ITEM.exec(lines[i]);
            const indent = item[1].replace(/\t/g, '    ').length;
            const depth = Math.min(3, Math.floor(indent / 2));
            let marker = item[2];
            let content = item[3].trim();
            const task = /^\[([ xX])\]\s+/.exec(content);
            if (task) {
              marker = task[1].toLowerCase() === 'x' ? '\u2611' : '\u2610';
              content = content.slice(task[0].length);
            } else if (/^\d/.test(marker)) marker = marker.replace(/[.)]$/, '.');
            else marker = '\u2022';
            const buffer = [content];
            i++;
            while (i < lines.length && lines[i].trim() && !NB_LIST_ITEM.test(lines[i]) &&
              !NB_BLOCK_START.test(lines[i]) && /^\s+/.test(lines[i])) {
              buffer.push(lines[i++].trim());
            }
            blocks.push(h('div', { key: blocks.length, className: 'rss-nb-listitem rss-nb-li-' + depth },
              h('span', { key: 'marker', className: 'rss-nb-li-marker' }, marker),
              h('span', { key: 'text', className: 'rss-nb-li-text' }, notebookInlineText(buffer.join(' ')))));
          }
          continue;
        }
        const buffer = [];
        while (i < lines.length && lines[i].trim() && !NB_BLOCK_START.test(lines[i])) {
          buffer.push({ text: lines[i].replace(/\\\s*$/, '').trim(), hard: /(?: {2,}|\\)\s*$/.test(lines[i]) });
          i++;
        }
        if (!buffer.length) { i++; continue; }
        const children = [];
        buffer.forEach((part, index) => {
          if (index) children.push(buffer[index - 1].hard ? h('br', { key: 'break' + index }) : ' ');
          children.push(notebookInlineText(part.text));
        });
        blocks.push(h('p', { key: blocks.length }, children));
      }
      return blocks;
    }

    // Notebook output may contain HTML generated by pandas. Rebuild only table
    // structure using safe React nodes; ignore attributes, scripts, CSS and SVG.
    function notebookHtmlTable(value, key) {
      const html = notebookText(value);
      if (!html || html.length > 500000 || !/<table\b/i.test(html) || typeof DOMParser === 'undefined') return null;
      // Whitelist markup BEFORE DOMParser: it must never see remote URLs,
      // embedded images, styles or other executable/resource-bearing nodes.
      const tokens = html.match(/<[^>]*>|[^<]+/g) || [];
      const safe = tokens.map(token => {
        const tag = /^<\s*(\/?)\s*(table|thead|tbody|tfoot|tr|td|th)\b[^>]*>$/i.exec(token);
        return tag ? '<' + (tag[1] ? '/' : '') + tag[2].toLowerCase() + '>'
          : token.startsWith('<') ? '' : token;
      }).join('');
      if (safe.length > 500000) return null;
      const parsed = new DOMParser().parseFromString(safe, 'text/html');
      const table = parsed.querySelector('table');
      if (!table) return null;
      const rows = Array.from(table.querySelectorAll('tr')).slice(0, 1500).map((tr, rowIndex) => {
        const cells = Array.from(tr.children).filter(el => /^(TH|TD)$/.test(el.tagName)).slice(0, 80);
        return h('tr', { key: rowIndex }, cells.map((cell, columnIndex) => h(
          cell.tagName === 'TH' ? 'th' : 'td',
          { key: columnIndex, scope: cell.tagName === 'TH' ? 'col' : undefined },
          (cell.textContent || '').trim().slice(0, 10000)
        )));
      });
      return rows.length ? h('div', { key, className: 'rss-nb-table-wrap', role: 'region',
        'aria-label': 'Notebook HTML 数据表格', tabIndex: 0 },
        h('table', { className: 'rss-nb-dataframe' }, h('tbody', null, rows))) : null;
    }

    // Some notebooks contain only a pandas text/plain representation.
    // Recognize its aligned index + column layout rather than displaying a
    // monospaced wall of text. Other stdout / prose remains unchanged.
    function notebookPlainTable(value, key) {
      const text = notebookText(value);
      if (!text || text.length > 250000) return null;
      const lines = text.trimEnd().split(/\r?\n/).filter(line => line.trim());
      if (lines.length < 2 || lines.length > 1501) return null;
      const names = lines[0].trim().split(/\s{2,}/);
      if (names.length < 2 || names.length > 80 || names.some(name => !name)) return null;
      const items = [];
      for (const line of lines.slice(1)) {
        if (/^\s*\[\d+ rows? x \d+ columns?\]\s*$/.test(line)) continue;
        if (!/^\s*\d+\s{2,}/.test(line)) return null;
        const fields = line.trim().split(/\s{2,}/);
        if (fields.length !== names.length + 1) return null;
        items.push(fields);
      }
      if (!items.length) return null;
      const rows = [['', ...names], ...items];
      return h('div', { key, className: 'rss-nb-table-wrap', role: 'region',
        'aria-label': 'Notebook 文本数据表格', tabIndex: 0 },
        h('table', { className: 'rss-nb-dataframe' },
          h('tbody', null, rows.map((fields, rowIndex) =>
            h('tr', { key: rowIndex }, fields.map((value, columnIndex) =>
              h(rowIndex === 0 || columnIndex === 0 ? 'th' : 'td',
                { key: columnIndex, scope: columnIndex === 0 ? 'row' : undefined }, value)))))));
    }

    function notebookHighlight(line, language) {
      if (language !== 'python') return line;
      const pieces = [];
      const tokens = /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|#[^\n]*|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/g;
      const keywords = /^(?:and|as|assert|async|await|break|class|continue|def|del|elif|else|except|False|finally|for|from|global|if|import|in|is|lambda|None|nonlocal|not|or|pass|raise|return|True|try|while|with|yield|match|case)$/;
      const builtins = /^(?:print|len|str|int|float|dict|list|tuple|set|range|enumerate|zip|sum|min|max|open|isinstance|super)$/;
      let last = 0;
      let token;
      while ((token = tokens.exec(line)) !== null) {
        if (token.index > last) pieces.push(line.slice(last, token.index));
        const value = token[0];
        const kind = value[0] === '#' ? 'comment'
          : value[0] === '"' || value[0] === "'" ? 'string'
          : /^\d/.test(value) ? 'number'
          : keywords.test(value) ? 'keyword'
          : builtins.test(value) ? 'builtin'
          : /^\s*\(/.test(line.slice(tokens.lastIndex)) ? 'function'
          : '';
        pieces.push(kind ? h('span', { key: token.index, className: 'rss-nb-token-' + kind }, value) : value);
        last = tokens.lastIndex;
      }
      if (last < line.length) pieces.push(line.slice(last));
      return pieces.length ? pieces : ' ';
    }

    function notebookCode(source, language) {
      const lines = source.slice(0, 1000000).split(/\r?\n/);
      const visible = lines.slice(0, 5000);
      return h('div', { className: 'rss-nb-code-scroll', role: 'region',
        'aria-label': '只读代码，带行号', tabIndex: 0 },
        h('div', { className: 'rss-nb-code-lines' },
          visible.map((line, index) => h('div', { key: index, className: 'rss-nb-code-line' },
            h('span', { className: 'rss-nb-line-number', 'aria-hidden': true }, String(index + 1)),
            h('span', { className: 'rss-nb-line-content' }, notebookHighlight(line, language))))),
        lines.length > visible.length &&
          h('div', { className: 'rss-nb-truncated' }, '代码过长，仅显示前 5000 行'));
    }

    function notebookOutputs(outputs) {
      return (Array.isArray(outputs) ? outputs : []).map((output, index) => {
        if (!output || typeof output !== 'object') return null;
        if (output.output_type === 'stream') {
          return h('pre', { key: index, className: 'rss-nb-stream' },
            notebookText(output.text).slice(0, 500000));
        }
        if (output.output_type === 'error') {
          return h('pre', { key: index, className: 'rss-nb-error' },
            notebookText(output.traceback).slice(0, 500000) ||
            [output.ename, output.evalue].filter(Boolean).join(': '));
        }
        const data = output.data || {};
        for (const mime of ['image/png', 'image/jpeg', 'image/gif']) {
          const encoded = notebookText(data[mime]).replace(/\s+/g, '');
          if (encoded && encoded.length <= NOTEBOOK_LIMIT * 2 && /^[A-Za-z0-9+/]*={0,2}$/.test(encoded)) {
            return h('div', { key: index, className: 'rss-nb-output' },
              h('img', { src: 'data:' + mime + ';base64,' + encoded, alt: 'Notebook image output', loading: 'lazy' }));
          }
        }
        const table = notebookHtmlTable(data['text/html'], index);
        if (table) return table;
        const richMarkdown = notebookText(data['text/markdown']);
        if (richMarkdown) return h('div', { key: index, className: 'rss-nb-markdown rss-nb-rich-markdown' },
          notebookMarkdown(richMarkdown.slice(0, 500000)));
        const plain = notebookText(data['text/plain']);
        if (plain) return notebookPlainTable(plain, index) ||
          h('pre', { key: index, className: 'rss-nb-output' }, plain.slice(0, 500000));
        return h('div', { key: index, className: 'rss-nb-muted' },
          '此输出仅提供不受支持的 HTML/SVG/交互内容，因此未执行或嵌入。');
      });
    }

    function NotebookDocument({ notebook, filename }) {
      const language = String(notebook.metadata?.language_info?.name ||
        notebook.metadata?.kernelspec?.language || 'python').toLowerCase();
      return h('div', { className: 'rss-nb-document' },
        h('header', { className: 'rss-nb-document-head' },
          h('span', { className: 'rss-nb-document-title', title: filename }, filename),
          h('span', { className: 'rss-nb-document-meta' }, notebook.cells.length, ' 个单元格 · 只读')),
        h('main', { className: 'rss-nb-page' },
          notebook.cells.map((cell, index) => h('section', {
              key: cell.id || index,
              className: 'rss-nb-cell rss-nb-' + cell.cell_type
            },
            cell.cell_type === 'markdown'
              ? h('div', { className: 'rss-nb-markdown' }, notebookMarkdown(notebookText(cell.source)))
              : h('div', { className: 'rss-nb-cell-stack' },
                  h('div', { className: 'rss-nb-cell-label' },
                    cell.cell_type === 'code' ? 'In [' + (cell.execution_count ?? ' ') + ']:' : 'Raw'),
                  h('div', { className: 'rss-nb-cell-main' },
                    notebookCode(notebookText(cell.source), language),
                    cell.cell_type === 'code' && notebookOutputs(cell.outputs)))))));
    }
    function notebookFilename(resourceAddress) {
      const value = typeof resourceAddress === 'string' ? resourceAddress : '';
      const cleaned = value.split(/[?#]/)[0];
      const parts = cleaned.split(/[\\/]/).filter(Boolean);
      return parts.length ? parts[parts.length - 1] : 'Notebook';
    }
    // Body for DSH's right-sidebar document preview. When a notebook is opened
    // from the workspace file tree, DSH reads the file (local or remote-SSH
    // routed) as complete bytes and hands them to this renderer; we decode,
    // validate nbformat 4, and render it read-only. Nothing is executed.
    function NotebookFileBody(props) {
      const content = props && props.content;
      const data = content && content.kind === 'bytes' ? content.data : undefined;
      if (data === undefined) {
        return h('div', { className: 'rss-nb-status rss-nb-muted', role: 'status' }, '正在读取 Notebook…');
      }
      if (data.byteLength > NOTEBOOK_LIMIT) {
        return h('div', { className: 'rss-nb-status rss-nb-alert', role: 'alert' }, 'Notebook 超过 12 MiB 预览限制。');
      }
      let notebook;
      try {
        const text = new TextDecoder('utf-8').decode(data);
        notebook = parseNotebook(JSON.parse(text));
      } catch (e) {
        return h('div', { className: 'rss-nb-status rss-nb-alert', role: 'alert' },
          '无法预览 Notebook：' + (e && e.message ? e.message : String(e)));
      }
      return h(NotebookDocument, { notebook, filename: notebookFilename(props && props.resourceAddress) });
    }
    const NOTEBOOK_BODY_ID = 'dsh-plugin-remote-ssh/notebook';
    function registerNotebookPreview(ctx) {
      // Host versions / test harnesses without the optional document preview
      // capability must still be able to load the SSH client and terminal.
      if (!ctx.documentPreviews?.register || !ctx.slots?.inject || !ctx.slots?.register) return;
      // Register .ipynb as an *extension* renderer in DSH's workspace document
      // preview. Extension priority wins over the built-in plain-text fallback,
      // so opening a Notebook from the workspace renders it instead of raw JSON.
      ctx.effect(() => ctx.documentPreviews.register({
        id: NOTEBOOK_BODY_ID,
        extensions: ['ipynb'],
        priority: 'extension',
        title: () => 'Notebook',
        loading: 'bytes-complete',
      }));
      ctx.effect(() => ctx.slots.inject('sidebar.right.tab.document', () =>
        ctx.slots.register({
          name: 'sidebar.right.tab.document',
          key: NOTEBOOK_BODY_ID,
        }, NotebookFileBody)));
    }


    function apply(ctx) {
      ctx.effect(() => {
        const style = document.createElement('style'); style.id = 'dsh-remote-ssh-style'; style.textContent = CSS;
        document.head.appendChild(style);
        return () => style.remove();
      }, 'remote-ssh:styles');
      ctx.effect(() => installTerminalClipboard(window, document, window.navigator?.clipboard),
        'remote-ssh:terminal-clipboard');
      // Official DSH settings section seam, as used by @dsh-ssh/dsh-ssh.
      // No main sidebar entry or shell-wide overlay is registered.
      ctx.slots.inject('settings.section', () => ctx.slots.register({
        name: 'settings.section',
        id: 'remote-ssh',
        order: 40,
        label: () => 'Remote SSH',
        // DSH's client Workspaces API takes a payload ({ path }), not a bare string.
        // Accept either spelling so a host-side change cannot silently drop the path.
        inject: () => ({
          createWorkspace: localPath => {
            const workspaces = ctx.workspaces;
            if (!workspaces || typeof workspaces.create !== 'function') return Promise.reject(new Error('DSH 工作区注册服务不可用'));
            return workspaces.create({ path: localPath });
          },
        }),
      }, RemoteSSHSettings));
      // DSH's official keyed Settings navigation-icon slot. The id must
      // match settings.section; the shell owns selection, button and label.
      ctx.slots.inject('settings.section.icon', () => ctx.slots.register({
        name: 'settings.section.icon', id: 'remote-ssh',
      }, ({ size = 16 }) => h(Icon, { name: 'terminal', size })));
      // DSH's own project creation and workspace selector consume these slots.
      // Priority -2 beats the stock picker (-0) and @dsh-ssh/dsh-ssh (-1).
      // Keep every directory-flow slot consistent: 0.3 has three holes
      // (conversation hero, sidebar, workspace.picker); 0.4 adds a fourth
      // (workspace.dialogs.directoryFlow, the Edit workspace dialog's
      // "Add folder"). Missing a hole lets the stock local picker render there.
      // DSH's native local chooser lives on uiWorkspace, NOT workspaces.
      // On Windows/Electron prefer the desktop bridge as the official
      // ui-directory-picker-native plugin does; never call the absent
      // former workspace-service picker API.
      const injectFlow = () => ({
        pickDirectory: () => {
          const desktop = window.__DSH_DIRECTORY_PICKER__;
          if (desktop && typeof desktop.pick === 'function') return desktop.pick();
          return ctx.uiWorkspace.pickDirectory();
        },
        // The browse capability is separate from native pick; do not use
        // directoryPicker.pick() as a fallback for a headless Web Host.
        listLocalDirectory: (directory, signal) => ctx.uiWorkspace.listDirectory(directory, signal),
        createLocalDirectory: (directory, name) => ctx.uiWorkspace.createDirectory(directory, name),
      });
      const directoryFlowSlots = [
        'conversation.hero.workspace.directoryFlow',
        'sidebar.workspaces.directoryFlow',
        'workspace.picker.directoryFlow',
        'workspace.dialogs.directoryFlow',
      ];
      for (const slotName of directoryFlowSlots) {
        // Each hole is injected independently: a slot that a given DSH version
        // does not declare simply never fires, it never blocks the others.
        ctx.slots.inject(slotName, () => ctx.slots.register({
          name: slotName, priority: -2, inject: injectFlow,
        }, RemoteProjectDirectoryFlow));
      }
      registerNotebookPreview(ctx);
    }
    exports.apply = apply;
    exports.inject = ['slots', 'workspaces', 'uiWorkspace', 'documentPreviews'];
    return module.exports;
  }
});
