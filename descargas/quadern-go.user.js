// ==UserScript==
// @name         Quadern Go
// @description  qBid adaptat al mòbil. Script no oficial.
// @version      1.7
// @match        https://www.empresaiformacio.org/sBid/*
// @run-at       document-end
// @inject-into  page
// @grant        none
// @noframes
// ==/UserScript==

(() => {
  'use strict';

  const BASE = 'https://www.empresaiformacio.org';
  if (location.origin !== BASE || !location.pathname.startsWith('/sBid/')) return;
  if (window !== top || document.getElementById('qmbar')) return;

  const CSS = "/* Base */\n\nhtml,body {\n  width: 100%!important;\n  min-width: 0!important;\n  margin: 0!important;\n  color: #172d39!important;\n  background: #f2f6f7!important;\n  font-family: system-ui,sans-serif!important;\n}\n\n* {\n  box-sizing: border-box;\n}\n\n#jspContainer {\n  position: fixed!important;\n  inset: 50px 0 0!important;\n  height: calc(100% - 50px)!important;\n  width: 100%!important;\n  border: 0!important;\n}\n\n.wrapper:has(#sidebar) {\n  width: 100%!important;\n  min-width: 0!important;\n}\n\n#sidebar {\n  position: fixed!important;\n  inset: 0 auto 0 0!important;\n  width: 260px!important;\n  max-width: 90vw!important;\n  min-width: 0!important;\n  margin: 0!important;\n  transform: none!important;\n  display: none!important;\n  z-index: 2000!important;\n  overflow: auto!important;\n  background: #15394a!important;\n  color: white!important;\n}\n\n#sidebar.qopen {\n  display: block!important;\n  box-shadow: 0 0 0 100vw #12283955;\n}\n\n#sidebar a {\n  display: block;\n  color: white!important;\n  font: 500 16px system-ui!important;\n  padding: 14px!important;\n}\n\n#content:has(#contentmain) {\n  position: fixed!important;\n  inset: 0!important;\n  height: 100%!important;\n  width: 100%!important;\n  min-width: 0!important;\n  padding: 0!important;\n  margin: 0!important;\n}\n\n#contentmain {\n  width: 100%!important;\n  position: fixed!important;\n  inset: 40px 0 0!important;\n  height: calc(100% - 40px)!important;\n  border: 0!important;\n}\n\n#sidebarCollapse {\n  display: none!important;\n}\n\n#titleInfo {\n  font-size: 13px!important;\n  line-height: 20px!important;\n  margin: 0!important;\n  padding: 9px 14px!important;\n  white-space: nowrap;\n  overflow: auto;\n  background: white!important;\n}\n\nbody:has(#workingForm) {\n  padding: 8px!important;\n  overflow: auto!important;\n}\n\n#agenda_1,#workingForm {\n  width: 100%!important;\n  min-width: 0!important;\n  margin: 0!important;\n  padding: 0!important;\n  font-size: 15px!important;\n  line-height: 1.45!important;\n}\n\n#workingForm .row {\n  margin: 0!important;\n  display: flex!important;\n  flex-wrap: wrap!important;\n}\n\n#workingForm .col-md-6 {\n  flex: 0 0 100%!important;\n  width: 100%!important;\n  max-width: 100%!important;\n  padding: 0!important;\n  float: none!important;\n}\n\n#workingForm .col-md-6:has(#agendadiv) {\n  order: -1;\n}\n\n#workingForm :is(.card,.panel) {\n  border: 1px solid #dfe8eb!important;\n  border-radius: 16px!important;\n  background: white!important;\n  margin: 0 0 12px!important;\n  box-shadow: 0 2px 6px #1233aa06;\n}\n\n#workingForm :is(.card-body,.panel-body) {\n  padding: 10px!important;\n  overflow-x: auto;\n}\n\n#workingForm :is(.card-header,.panel-heading,.panel-footer,.card-footer) {\n  border: 0!important;\n  background: #e0f0ef!important;\n  color: #114848!important;\n  padding: 12px!important;\n  border-radius: 12px!important;\n  font-weight: 650;\n  overflow: auto;\n}\n\n#workingForm a:not(.btn) {\n  color: #00696a!important;\n  text-decoration: underline;\n  text-underline-offset: 3px;\n}\n\n#workingForm .btn {\n  min-height: 42px;\n  border-radius: 10px!important;\n  font-size: 15px!important;\n}\n\n#workingForm .btn-primary {\n  background: #086961!important;\n  color: white!important;\n  border-color: #086961!important;\n}\n\n#workingForm .form-group {\n  margin: 0 0 10px!important;\n  padding: 8px 0!important;\n  border-bottom: 1px solid #e6edef;\n}\n\n#workingForm [class*=\"col-sm-\"] {\n  float: none!important;\n  width: 100%!important;\n  max-width: 100%!important;\n  flex: 0 0 100%!important;\n  text-align: left!important;\n  padding: 3px 4px!important;\n  overflow-wrap: anywhere;\n}\n\n#workingForm div[id^=\"activitat\"]:has(select) {\n  display: flex!important;\n  align-items: center;\n  gap: 6px;\n  flex-wrap: wrap;\n}\n\n#workingForm div[id^=\"activitat\"]>.col-sm-10 {\n  order: -1;\n  flex: 1 1 155px!important;\n}\n\n#workingForm div[id^=\"activitat\"]>.col-sm-2 {\n  flex: 0 0 112px!important;\n}\n\n#workingForm :is(input:not([type=hidden]):not([type=checkbox]):not([type=radio]),select,textarea) {\n  font-size: 16px!important;\n  min-height: 45px!important;\n  max-width: 100%!important;\n  border: 1px solid #9bb9bb!important;\n  border-radius: 10px!important;\n  padding: 6px!important;\n}\n\n#workingForm textarea {\n  min-height: 100px!important;\n}\n\n#agendadiv {\n  overflow: auto;\n  width: 100%!important;\n}\n\n#agendadiv table {\n  width: 100%!important;\n  min-width: 0!important;\n}\n\n#monthView {\n  table-layout: fixed!important;\n  border-spacing: 3px!important;\n  border-collapse: separate!important;\n}\n\n#monthView td {\n  font: 500 13px system-ui!important;\n  text-align: center!important;\n  padding: 0!important;\n  min-width: 0!important;\n  overflow-wrap: anywhere;\n}\n\n#monthView td[id^=cellDay] {\n  height: 43px!important;\n  border-radius: 10px!important;\n  border: 1px solid #162e3718!important;\n  font-size: 16px!important;\n}\n\n#monthView .AgCellSelected {\n  outline: 2px solid #084e55!important;\n  outline-offset: -2px;\n}\n\n#monthView td a {\n  display: block;\n  padding: 8px 0;\n}\n\n#workingForm .my-legend {\n  font-size: 13px!important;\n  line-height: 1.6!important;\n}\n\n#titleInfo {\n  display: none!important;\n}\n\n#contentmain {\n  inset: 0!important;\n  height: 100%!important;\n}\n\n#workingForm.form-horizontal .panel {\n  border: none!important;\n  box-shadow: none!important;\n  border-radius: 0!important;\n}\n\n#workingForm.form-horizontal .panel-body {\n  padding: 5px!important;\n}\n\n#workingForm.form-horizontal .form-group {\n  font-size: 14px;\n  line-height: 1.35;\n  margin: 0!important;\n}\n\n#workingForm.form-horizontal .panel-heading {\n  font-size: 14px!important;\n  padding: 9px!important;\n  border-radius: 8px!important;\n}\n\n#workingForm div[id^=activitat]:has(select) {\n  display: grid!important;\n  grid-template-columns: minmax(0,1fr) 108px;\n  gap: 4px;\n  align-items: center;\n  padding: 10px 0!important;\n}\n\n#workingForm div[id^=activitat]:has(select)::before,#workingForm div[id^=activitat]:has(select)::after {\n  display: none!important;\n}\n\n#workingForm div[id^=activitat]>label.col-sm-9 {\n  grid-column: 1;\n  grid-row: 1;\n  margin: 0!important;\n  font-size: 14px!important;\n  font-weight: 500!important;\n}\n\n#workingForm div[id^=activitat]>.col-sm-1 {\n  grid-column: 1;\n  grid-row: 2;\n  color: #536879;\n  font-size: 12px;\n  padding: 0 4px!important;\n  margin: 0!important;\n}\n\n#workingForm div[id^=activitat]>.col-sm-2 {\n  grid-column: 2;\n  grid-row: 1/3;\n  padding: 0!important;\n}\n\n#workingForm div[id^=activitat] select {\n  width: 100%!important;\n  min-width: 0!important;\n  font: 600 14px system-ui!important;\n  color: #085b60!important;\n  background: #e4f6f3!important;\n  border: 1px solid #b1dbd6!important;\n  border-radius: 12px!important;\n  appearance: auto!important;\n}\n\n#workingForm div[id^=activitat] select:disabled {\n  opacity: .55;\n}\n\n#workingForm .panel-footer .btn {\n  display: block!important;\n  width: 100%!important;\n  margin: 4px 0!important;\n  padding: 12px!important;\n}\n\n#workingForm .panel-footer .btn-danger {\n  background: #fff!important;\n  color: #973940!important;\n  border-color: #ecd2d7!important;\n}\n\n#workingForm .qm-section {\n  font-weight: 650!important;\n  font-size: 13px!important;\n  color: #20506e;\n  background: #edf4f9;\n  border-radius: 8px;\n  padding: 10px!important;\n}\n\n#workingForm .qm-section label {\n  margin: 0!important;\n  font-weight: inherit!important;\n}\n\nhtml.qm .qm-info {\n  display: none!important;\n}\n\n#workingForm .qm-expand {\n  background: white;\n  border: 1px solid #cddce2;\n  color: #16405b;\n  border-radius: 9px;\n  padding: 10px 14px;\n  font: 500 14px system-ui;\n  margin: 6px 0;\n  width: 100%;\n}\n\n#sidebar.qopen {\n  width: min(310px,86vw)!important;\n  background: #fff!important;\n  color: #193e59!important;\n  padding: 18px 14px!important;\n  border-radius: 0 20px 20px 0!important;\n  box-shadow: 0 15px 48px #0f263747!important;\n}\n\n#sidebar.qopen :is(.container,.row,.row-fluid,.sidebar-menu,.sidebar-header,#contenedorLogo,[class*=col-],.navbar-nav,#menu_items,#menu_items>li,.dropdown) {\n  display: block!important;\n  float: none!important;\n  position: static!important;\n  background: transparent!important;\n  width: 100%!important;\n  max-width: none!important;\n  margin: 0!important;\n  padding: 0!important;\n  min-height: 0!important;\n  height: auto!important;\n  border: 0!important;\n  box-shadow: none!important;\n}\n\n#sidebar.qopen :is(.navbar-toggle,.menu-toggle,.navbar-header:has(.navbar-toggle),.sidebar-menu button:not(#LogoPrincipal),#menu_items:before,.sidebar-menu:before,.sidebar-menu:after) {\n  display: none!important;\n  content: none!important;\n}\n\n#sidebar.qopen .sidebar-menu :is(.navbar-collapse,.collapse:has(#menu_items),.navbar) {\n  display: block!important;\n  height: auto!important;\n  overflow: visible!important;\n  margin: 0!important;\n  padding: 0!important;\n  border: none!important;\n  background: transparent!important;\n}\n\n#sidebar.qopen #LogoPrincipal {\n  background: #e8f4f3!important;\n  border: 0!important;\n  border-radius: 12px!important;\n  font: 600 14px system-ui!important;\n  color: #10534f!important;\n  padding: 10px!important;\n}\n\n#sidebar.qopen a {\n  float: none!important;\n  border: 0!important;\n  text-shadow: none!important;\n  box-shadow: none!important;\n  background: none!important;\n  color: #193e59!important;\n  text-decoration: none!important;\n  line-height: 24px!important;\n  border-radius: 12px!important;\n  padding: 12px!important;\n  overflow-wrap: anywhere!important;\n  white-space: normal!important;\n  margin: 3px 0!important;\n}\n\n#sidebar.qopen li {\n  list-style: none!important;\n  border: 0!important;\n  background: none!important;\n}\n\n#sidebar.qopen .navbar-nav a:not(#menu_items a) {\n  font: 600 15px system-ui!important;\n  padding: 17px 10px!important;\n  background: #edf5fa!important;\n}\n\n#sidebar.qopen #menu_items {\n  margin-top: 16px!important;\n  border-top: 1px solid #dee8ed!important;\n  padding-top: 10px!important;\n}\n\n#sidebar.qopen #menu_items>li:first-child>a,#sidebar.qopen a:active {\n  background: #e1f4ef!important;\n  color: #006359!important;\n}\n\n#sidebar.qopen #menu_items>li:last-child>a {\n  color: #a53845!important;\n}\n\n#sidebar.qopen #menu_items>li>a span {\n  margin-right: 9px;\n}\n\n#sidebar.qopen .qm-hide {\n  display: none!important;\n}\n\n#qmshade {\n  position: fixed;\n  inset: 0;\n  background: #11294060;\n  z-index: 1999;\n  display: none;\n}\n\nbody:has(#sidebar.qopen) #qmshade {\n  display: block;\n}\n\n/* Inicio de sesión */\n\nhtml.qm {\n  --fons: #f2f6f7;\n  --targeta: #fff;\n  --text: #123449;\n  --suau: #55707f;\n  --vora: #a9c0cb;\n  --camp: #fff;\n  --accent: #086961;\n  --sobre-accent: #fff;\n  --error: #b3262e;\n  --error-fons: #fdecec;\n}\n\nhtml.qm-dark {\n  color-scheme: dark;\n  --fons: #0f1b23;\n  --targeta: #172832;\n  --text: #e4eef2;\n  --suau: #9db4bf;\n  --vora: #486270;\n  --camp: #0f1b23;\n  --accent: #5fd6c0;\n  --sobre-accent: #06302b;\n  --error: #ff9a9a;\n  --error-fons: #3d2024;\n}\n\nbody:has(#loginForm) {\n  background: var(--fons) !important;\n  color: var(--text) !important;\n  overflow: auto !important;\n  height: auto !important;\n  min-height: 100vh;\n  padding: 0 22px !important;\n}\n\nbody:has(#loginForm) :is(#pageHeader, #pageFooter, #pageBody, #pageHeader div:not(#cambraImage), #pageBody div:has(#loginForm), #pageFooter div:not(.footer-column)) {\n  position: static !important;\n  float: none !important;\n  display: block !important;\n  width: 100% !important;\n  max-width: 420px !important;\n  height: auto !important;\n  min-height: 0 !important;\n  margin: 0 auto !important;\n  padding: 0 !important;\n  background: none !important;\n  border: 0 !important;\n  box-shadow: none !important;\n}\n\nbody:has(#loginForm) :is(#pageHeader #cambraImage, #pageFooter .row .footer-column, #pageBody .col-md-3:has(a[href*=\"play.google\"]), #pageBody .col-sm-7:has(img):not(:has(form))) {\n  display: none !important;\n}\n\nbody:has(#loginForm) #pageHeader .links {\n  text-align: right;\n  padding: 14px 0 0 !important;\n}\n\nbody:has(#loginForm) :is(#pageHeader, #pageFooter) a {\n  display: inline-block;\n  padding: 10px 4px;\n  font: 14px system-ui !important;\n  color: var(--suau) !important;\n}\n\nbody:has(#loginForm) #pageHeader .glyphicon {\n  color: inherit;\n}\n\nbody:has(#loginForm) #pageFooter ul {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: center;\n  gap: 0 14px;\n  padding: 8px 0 24px !important;\n}\n\nbody:has(#loginForm) #pageFooter li {\n  margin: 0 !important;\n}\n\n#loginForm {\n  margin: 5vh 0 20px !important;\n  color: var(--text);\n}\n\n#loginForm::before {\n  content: attr(data-qm-title);\n  display: block;\n  font: 700 29px/1.15 system-ui;\n  letter-spacing: -.4px;\n}\n\n#loginForm::after {\n  content: none;\n}\n\n#loginForm .form-group {\n  margin: 0 !important;\n}\n\n#loginForm .form-group:has([name=username]) {\n  margin-top: 26px !important;\n}\n\n#loginForm label {\n  display: block;\n  margin: 0 0 6px !important;\n  padding: 0 !important;\n  font: 600 15px system-ui !important;\n  color: var(--text) !important;\n}\n\n#loginForm input:is([name=username], [name=password]) {\n  display: block;\n  width: 100% !important;\n  height: 54px !important;\n  margin: 0 0 18px !important;\n  padding: 0 16px !important;\n  font: 17px system-ui !important;\n  color: var(--text) !important;\n  background: var(--camp) !important;\n  border: 1.5px solid var(--vora) !important;\n  border-radius: 14px !important;\n  box-shadow: none !important;\n}\n\n#loginForm input:is([name=username], [name=password]):focus {\n  border-color: var(--accent) !important;\n  outline: 3px solid color-mix(in srgb, var(--accent) 28%, transparent);\n}\n\n#loginForm input[style*=\"3px\"]:is([name=username], [name=password]) {\n  border-color: var(--error) !important;\n}\n\n#loginForm .qm-pass {\n  position: relative;\n}\n\n#loginForm .qm-pass input[name=password] {\n  padding-right: 92px !important;\n}\n\n#loginForm .qm-eye {\n  position: absolute;\n  right: 5px;\n  bottom: 5px;\n  height: 44px;\n  padding: 0 12px;\n  border: 0;\n  border-radius: 10px;\n  background: transparent;\n  color: var(--accent);\n  font: 600 14px system-ui;\n}\n\n#loginForm .form-group.text-right {\n  display: block !important;\n  margin-top: 4px !important;\n}\n\n#loginForm .form-group.text-right label,\n#loginForm .form-group.text-right .glyphicon {\n  display: none !important;\n}\n\n#loginForm .form-group.text-right .btn {\n  width: 100% !important;\n  height: 54px !important;\n  border: 0 !important;\n  border-radius: 14px !important;\n  background: var(--accent) !important;\n  color: var(--sobre-accent) !important;\n  font: 700 17px system-ui !important;\n}\n\n#loginForm .form-group.text-right .btn::before {\n  content: attr(data-qm-label);\n}\n\n#loginForm .form-group.text-right .btn:active {\n  filter: brightness(.9);\n}\n\n#loginForm a.link {\n  display: block;\n  padding: 16px 0;\n  text-align: center;\n  font: 600 15px system-ui;\n  color: var(--accent) !important;\n}\n\n#loginForm a.link u {\n  text-underline-offset: 4px;\n}\n\n#loginForm #messageBox {\n  margin: 0 0 16px !important;\n  color: var(--error);\n  font: 15px/1.45 system-ui;\n}\n\n#loginForm #messageBox .alert {\n  float: none;\n  width: 100%;\n  margin: 0;\n  padding: 12px 14px;\n  border: 0;\n  border-radius: 12px;\n  background: var(--error-fons);\n  color: var(--error);\n  font-size: 15px !important;\n}\n\n#loginForm .qm-note {\n  margin: 10px 0 0;\n  padding-top: 16px;\n  border-top: 1px solid color-mix(in srgb, var(--vora) 45%, transparent);\n  text-align: center;\n  font: 14px/1.45 system-ui;\n  color: var(--suau);\n}\n\n/* Recuperar contrasenya i Contacta'ns */\n\nbody:has(#loginForm) .modal-dialog {\n  width: auto !important;\n  max-width: 440px;\n  margin: 18px auto !important;\n}\n\nbody:has(#loginForm) .modal-content {\n  border: 0;\n  border-radius: 20px;\n  background: var(--targeta);\n  color: var(--text);\n  font: 15px/1.5 system-ui;\n}\n\nbody:has(#loginForm) .modal:is(#restorePassword, #contacte) {\n  padding: 0 14px !important;\n}\n\nbody:has(#loginForm) .modal-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 16px 8px 4px 20px;\n  border: 0;\n}\n\nbody:has(#loginForm) .modal-header::before,\nbody:has(#loginForm) .modal-header::after {\n  content: none;\n}\n\nbody:has(#loginForm) .modal-title {\n  margin: 0;\n  font: 700 20px system-ui;\n}\n\nbody:has(#loginForm) .modal-header .close {\n  order: 2;\n  width: 46px;\n  height: 46px;\n  margin: 0;\n  color: var(--text);\n  opacity: 1;\n  text-shadow: none;\n}\n\nbody:has(#loginForm) .modal-body {\n  padding: 10px 20px;\n}\n\nbody:has(#loginForm) .modal-body a {\n  color: var(--accent);\n  overflow-wrap: anywhere;\n}\n\nbody:has(#loginForm) #restorePassword .form-group {\n  margin: 14px 0 0;\n}\n\nbody:has(#loginForm) #restorePassword label {\n  margin-bottom: 6px;\n  font: 600 15px system-ui;\n  color: var(--text);\n}\n\nbody:has(#loginForm) #restorePassword .input-group {\n  display: block;\n  width: 100%;\n}\n\nbody:has(#loginForm) #restorePassword .input-group-addon {\n  display: none;\n}\n\nbody:has(#loginForm) #restorePassword input {\n  float: none;\n  width: 100% !important;\n  height: 52px !important;\n  padding: 0 16px !important;\n  font: 17px system-ui !important;\n  color: var(--text) !important;\n  background: var(--camp) !important;\n  border: 1.5px solid var(--vora) !important;\n  border-radius: 14px !important;\n}\n\nbody:has(#loginForm) #restorePassword .modal-footer {\n  padding: 16px 20px 20px;\n  border: 0;\n}\n\nbody:has(#loginForm) #restorePassword .modal-footer .btn {\n  width: 100%;\n  height: 52px;\n  border: 0;\n  border-radius: 14px;\n  background: var(--accent);\n  color: var(--sobre-accent);\n  font: 700 16px system-ui;\n}\n\n/* Avís de cookies */\n\n#portlet_gdpr_block .portlet_cookies {\n  bottom: 0 !important;\n  max-height: 80vh;\n  overflow: auto;\n  padding: 8px 20px 20px !important;\n  border-radius: 20px 20px 0 0;\n  background: var(--targeta) !important;\n}\n\n#portlet_gdpr_block .container {\n  display: block !important;\n  width: 100% !important;\n  padding: 0 !important;\n}\n\n#portlet_gdpr_block .titol {\n  font: 700 18px system-ui !important;\n  color: var(--text) !important;\n}\n\n#portlet_gdpr_block .descripcio {\n  width: 100% !important;\n  margin: 0 !important;\n  padding: 8px 0 14px !important;\n  font: 14px/1.5 system-ui !important;\n  color: var(--suau) !important;\n}\n\n#portlet_gdpr_block .descripcio a {\n  color: var(--accent);\n}\n\n#portlet_gdpr_block :is(.boto, .boto2) {\n  position: static !important;\n  display: grid !important;\n  grid-template-columns: 1fr 1fr;\n  gap: 10px;\n  width: 100% !important;\n  height: auto !important;\n  padding: 0 !important;\n}\n\n#portlet_gdpr_block :is(.boto2, .configurar) {\n  grid-column: 1 / -1;\n}\n\n#portlet_gdpr_block .boto button {\n  height: 48px;\n  margin: 0 !important;\n  padding: 0 8px !important;\n  border: 0 !important;\n  border-radius: 12px !important;\n  background: var(--accent) !important;\n  color: var(--sobre-accent) !important;\n  font: 600 15px system-ui !important;\n}\n\n#portlet_gdpr_block .boto .configurar {\n  order: 2;\n  background: transparent !important;\n  color: var(--accent) !important;\n}\n\n#portlet_gdpr.modal_cookies {\n  left: 12px !important;\n  right: 12px;\n  width: auto !important;\n  margin: 0 !important;\n  border-radius: 20px;\n  background: var(--targeta);\n  color: var(--text);\n}\n\n#portlet_gdpr .modal-footer_cookies {\n  background: transparent;\n  border-color: var(--vora);\n}\n\n#portlet_gdpr :is(a, .close) {\n  color: var(--accent);\n}\n\n#portlet_gdpr a:is(.desar, .acceptar, .refusar) {\n  margin: 3px 0;\n  border: 1px solid var(--accent);\n  background: transparent;\n  color: var(--accent);\n}\n\n/* Mode fosc */\n\nhtml.qm-dark,\nhtml.qm-dark body {\n  color: var(--text) !important;\n  background: var(--fons) !important;\n}\n\nhtml.qm-dark #workingForm :is(.card, .panel, .panel-body, .card-body) {\n  background: var(--targeta) !important;\n  border-color: #2b414d !important;\n  color: var(--text) !important;\n}\n\nhtml.qm-dark #workingForm :is(.card-header, .panel-heading, .panel-footer, .card-footer) {\n  background: #1d3b42 !important;\n  color: #c9efe6 !important;\n}\n\nhtml.qm-dark #workingForm :is(label, p, h1, h2, h3, h4, h5) {\n  color: inherit !important;\n}\n\nhtml.qm-dark #workingForm a:not(.btn) {\n  color: #7fe0cd !important;\n}\n\nhtml.qm-dark #workingForm .form-group {\n  border-color: #2b414d;\n}\n\nhtml.qm-dark #workingForm :is(input:not([type=hidden]):not([type=checkbox]):not([type=radio]), select, textarea) {\n  background: var(--camp) !important;\n  border-color: var(--vora) !important;\n  color: var(--text) !important;\n}\n\nhtml.qm-dark #workingForm div[id^=activitat] select {\n  background: #173f40 !important;\n  border-color: #2f6763 !important;\n  color: #c9f5ea !important;\n}\n\nhtml.qm-dark #workingForm div[id^=activitat] > .col-sm-1 {\n  color: var(--suau);\n}\n\nhtml.qm-dark #workingForm .btn-primary {\n  background: var(--accent) !important;\n  border-color: var(--accent) !important;\n  color: var(--sobre-accent) !important;\n}\n\nhtml.qm-dark #workingForm .panel-footer .btn-danger {\n  background: transparent !important;\n  border-color: #7b4046 !important;\n  color: #ffabab !important;\n}\n\nhtml.qm-dark #workingForm .qm-section {\n  background: #1b3140;\n  color: #cbe2f0;\n}\n\nhtml.qm-dark #workingForm .qm-expand {\n  background: transparent;\n  border-color: var(--vora);\n  color: var(--text);\n}\n\nhtml.qm-dark #sidebar.qopen {\n  background: var(--targeta) !important;\n  color: var(--text) !important;\n}\n\nhtml.qm-dark #sidebar.qopen a {\n  color: var(--text) !important;\n}\n\nhtml.qm-dark #sidebar.qopen :is(#LogoPrincipal, .navbar-nav a:not(#menu_items a)) {\n  background: #1d3b42 !important;\n  color: #c9efe6 !important;\n}\n\nhtml.qm-dark #sidebar.qopen #menu_items {\n  border-color: #2b414d !important;\n}\n\nhtml.qm-dark #sidebar.qopen #menu_items > li:first-child > a,\nhtml.qm-dark #sidebar.qopen a:active {\n  background: #1d4a48 !important;\n  color: #a9f0e0 !important;\n}\n\nhtml.qm-dark #sidebar.qopen #menu_items > li:last-child > a {\n  color: #ffabab !important;\n}\n\nhtml.qm-dark :is(.modal-content, .ui-dialog) {\n  background: var(--targeta) !important;\n  color: var(--text) !important;\n}\n\n/* Superfícies que qBid pinta de clar i aquí no tenen regla pròpia (ho marca quadern.js).\n   Els :not(#_) només pugen la prioritat per davant de la resta. */\nhtml.qm-dark .qm-surface:not(#_):not(#_):not(#_) {\n  background-color: var(--targeta) !important;\n  border-color: #2b414d !important;\n}\n\nhtml.qm-dark .qm-light-text:not(#_):not(#_):not(#_) {\n  color: var(--text) !important;\n}\n\nhtml.qm-dark .qm-dark-text:not(#_):not(#_):not(#_) {\n  color: #172d39 !important;\n}\n\n/* Agenda */\n\nhtml.qm {\n  --info: #cdebd9;\n  --info-text: #12513a;\n  --pendent: #ffdcc7;\n  --pendent-text: #8a3a0b;\n  --baixa: #fff0a0;\n  --baixa-text: #5a4a00;\n  --festa: #e0dbff;\n  --festa-text: #3d2f8f;\n  --medica: #d63a52;\n  --medica-text: #fff;\n  --buit: #eef3f5;\n}\n\nhtml.qm-dark {\n  --info: #1d4d39;\n  --info-text: #b6f0d0;\n  --pendent: #5a3318;\n  --pendent-text: #ffd3b4;\n  --baixa: #5c5016;\n  --baixa-text: #ffeb8f;\n  --festa: #393267;\n  --festa-text: #ddd6ff;\n  --medica: #c4324c;\n  --buit: #1b2c36;\n}\n\nhtml.qm body:has(#monthView) {\n  padding: 6px 14px 28px !important;\n}\n\nhtml.qm body:has(#monthView) :is(.panel, .card, .panel-body, .card-body, .well) {\n  margin-top: 0 !important;\n  padding: 0 !important;\n  background: transparent !important;\n  border: 0 !important;\n  border-radius: 0 !important;\n  box-shadow: none !important;\n  overflow: visible;\n}\n\nhtml.qm body:has(#monthView) :is(.panel-heading, .card-header) {\n  min-height: 0 !important;\n  margin: 0 !important;\n  padding: 16px 2px 10px !important;\n  background: transparent !important;\n  border: 0 !important;\n  color: var(--text) !important;\n  font: 650 17px/1.35 system-ui !important;\n  text-align: left !important;\n}\n\nhtml.qm body:has(#monthView) :is(.panel-heading, .card-header) * {\n  float: none !important;\n  margin: 0;\n  font: inherit;\n  text-align: left !important;\n}\n\nhtml.qm body:has(#monthView) .badge {\n  margin-left: 6px;\n  padding: 3px 9px;\n  border-radius: 20px;\n  background: var(--accent);\n  color: var(--sobre-accent);\n  font: 700 13px system-ui;\n}\n\nhtml.qm #agendadiv {\n  padding: 10px 8px 12px !important;\n  border: 1px solid color-mix(in srgb, var(--vora) 45%, transparent);\n  border-radius: 20px;\n  background: var(--targeta) !important;\n  color: var(--text) !important;\n}\n\nhtml.qm #agendadiv :is(fieldset, table, tbody, tr, div) {\n  border-color: transparent !important;\n  border-width: 0 !important;\n  background: transparent !important;\n}\n\nhtml.qm #agendadiv font {\n  outline: 0 !important;\n  color: inherit !important;\n  font: inherit !important;\n  word-spacing: -.3em;\n}\n\nhtml.qm #agendadiv td:is(.AgHeader, .AgMonthHeader) {\n  background: transparent !important;\n  border: 0 !important;\n  color: var(--text) !important;\n}\n\nhtml.qm #agendadiv td.AgHeader {\n  height: 46px;\n  font: 700 19px system-ui !important;\n  word-spacing: normal;\n}\n\nhtml.qm #agendadiv td.AgHeader font {\n  word-spacing: normal;\n}\n\nhtml.qm #agendadiv td.AgHeader * {\n  color: inherit !important;\n}\n\nhtml.qm #agendadiv td.AgHeader img {\n  width: 26px;\n  height: 26px;\n  border: 0 !important;\n  opacity: .7;\n}\n\nhtml.qm-dark #agendadiv td.AgHeader img {\n  filter: invert(1);\n}\n\nhtml.qm #agendadiv img[src*=calendarFBack] {\n  content: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='26' height='26' fill='none' stroke='%23000' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M13 7l-6 6 6 6M20 7l-6 6 6 6'/%3E%3C/svg%3E\");\n}\n\nhtml.qm #agendadiv img[src*=calendarBack] {\n  content: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='26' height='26' fill='none' stroke='%23000' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M16 7l-6 6 6 6'/%3E%3C/svg%3E\");\n}\n\nhtml.qm #agendadiv img[src*=calendarNext] {\n  content: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='26' height='26' fill='none' stroke='%23000' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M10 7l6 6-6 6'/%3E%3C/svg%3E\");\n}\n\nhtml.qm #agendadiv img[src*=calendarFNext] {\n  content: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='26' height='26' fill='none' stroke='%23000' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 7l6 6-6 6M13 7l6 6-6 6'/%3E%3C/svg%3E\");\n}\n\nhtml.qm #agendadiv td.AgMonthHeader,\nhtml.qm #monthView tr:has(td:nth-child(7)) td.AgHeader {\n  height: 30px;\n  color: var(--suau) !important;\n  font: 600 13px system-ui !important;\n}\n\nhtml.qm #monthView {\n  border-spacing: 4px !important;\n}\n\nhtml.qm #monthView tr {\n  height: auto;\n}\n\nhtml.qm #monthView td[class^=AgCell] {\n  height: 44px !important;\n  border: 0 !important;\n  border-radius: 12px !important;\n  outline: 0 !important;\n  background: transparent !important;\n  color: var(--text) !important;\n  font: 600 16px system-ui !important;\n}\n\nhtml.qm #monthView td[class^=AgCell]:not([id^=cellDay]) {\n  height: 0 !important;\n}\n\nhtml.qm #monthView td[class^=AgCellInfo] {\n  background: var(--info) !important;\n  color: var(--info-text) !important;\n}\n\nhtml.qm #monthView td[class^=AgCellData] {\n  background: var(--pendent) !important;\n  color: var(--pendent-text) !important;\n}\n\nhtml.qm #monthView td[class^=AgCellBaixa] {\n  background: var(--baixa) !important;\n  color: var(--baixa-text) !important;\n}\n\nhtml.qm #monthView td[class^=AgCellFesta] {\n  background: var(--festa) !important;\n  color: var(--festa-text) !important;\n}\n\nhtml.qm #monthView td[class^=AgCellMedic] {\n  background: var(--medica) !important;\n  color: var(--medica-text) !important;\n}\n\nhtml.qm #monthView td[class^=AgCellSelected] {\n  background: var(--accent) !important;\n  color: var(--sobre-accent) !important;\n}\n\nhtml.qm #monthView td:is(.AgCellF, .AgCellDataF, .AgCellSelectedF) {\n  box-shadow: inset 0 0 0 2px var(--error);\n}\n\nhtml.qm #monthView td:not([class^=AgCellSelected]) .AgCellToday {\n  text-decoration: underline 3px var(--accent);\n  text-underline-offset: 5px;\n}\n\nhtml.qm #monthView td a {\n  color: inherit !important;\n  text-decoration: none !important;\n}\n\nhtml.qm .qm-legend-old {\n  display: none !important;\n}\n\nhtml.qm .qm-legend {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px 18px;\n  padding: 14px 4px 4px;\n  color: var(--suau);\n  font: 14px system-ui;\n}\n\nhtml.qm .qm-legend span {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n}\n\nhtml.qm .qm-legend i {\n  width: 16px;\n  height: 16px;\n  border-radius: 5px;\n}\n\nhtml.qm .qm-legend .qm-info-day { background: var(--info); }\nhtml.qm .qm-legend .qm-pendent { background: var(--pendent); }\nhtml.qm .qm-legend .qm-baixa { background: var(--baixa); }\nhtml.qm .qm-legend .qm-festa { background: var(--festa); }\nhtml.qm .qm-legend .qm-medica { background: var(--medica); }\n\nhtml.qm body:has(#monthView) .list-group {\n  margin: 0 !important;\n}\n\nhtml.qm body:has(#monthView) .list-group-item {\n  margin: 0 0 8px !important;\n  padding: 16px !important;\n  background: var(--targeta) !important;\n  border: 1px solid color-mix(in srgb, var(--vora) 45%, transparent) !important;\n  border-radius: 16px !important;\n  color: var(--text) !important;\n  font: 600 16px/1.4 system-ui !important;\n  text-align: left !important;\n  text-decoration: none !important;\n}\n\nhtml.qm body:has(#monthView) .list-group-item a {\n  color: var(--accent) !important;\n}\n\nhtml.qm body:has(#monthView) a.list-group-item {\n  color: var(--accent) !important;\n}\n\nhtml.qm #monthView td.AgCell[id^=cellDay],\nhtml.qm #monthView td.AgCellF[id^=cellDay] {\n  background: var(--buit) !important;\n}\n\nhtml.qm #monthView td[class^=AgCellSelected] {\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 35%, transparent);\n}\n\n/* Dia: les categories es queden a dalt en baixar */\n\nhtml.qm #workingForm.form-horizontal :is(.panel, .panel-body) {\n  overflow: visible !important;\n}\n\nhtml.qm #workingForm .qm-section {\n  position: sticky;\n  top: 0;\n  z-index: 2;\n  margin: 10px 0 4px !important;\n  padding: 10px 12px !important;\n  border: 0 !important;\n  border-radius: 10px;\n  background: #dcebf4 !important;\n  color: #173f5a !important;\n  box-shadow: 0 2px 0 var(--fons, #f2f6f7);\n}\n\nhtml.qm-dark #workingForm .qm-section {\n  background: #1f3a4c !important;\n  color: #d3e8f5 !important;\n}\n\nhtml.qm #workingForm div[id^=activitat]:has(select) {\n  padding: 6px 2px !important;\n}\n\nhtml.qm #workingForm div[id^=activitat].qm-filled > label {\n  font-weight: 650 !important;\n}\n\nhtml.qm #workingForm div[id^=activitat].qm-filled select:not(#_) {\n  background: var(--accent) !important;\n  border-color: var(--accent) !important;\n  color: var(--sobre-accent) !important;\n}\n\nhtml.qm #workingForm div[id^=activitat]:not(.qm-filled) select:not(#_) {\n  background: transparent !important;\n  color: var(--suau, #55707f) !important;\n}\n\nhtml.qm #workingForm.form-horizontal .panel-footer {\n  position: sticky;\n  bottom: 0;\n  z-index: 3;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n  box-shadow: 0 -6px 14px #0002;\n}\n\nhtml.qm .qm-total {\n  flex: 1 0 100%;\n  font: 700 15px system-ui;\n}\n\nhtml.qm .qm-expand {\n  display: block;\n  width: 100%;\n  min-height: 44px;\n  margin: 4px 0 12px;\n  padding: 10px 14px;\n  border: 1px solid var(--vora, #a9c0cb);\n  border-radius: 12px;\n  background: transparent;\n  color: var(--text, #123449);\n  font: 600 14px system-ui;\n  text-align: left;\n}\n";

  // Textos propios: en catalán si el móvil está en catalán, si no en castellano
  const LANG = /^ca\b/i.test(window.qmLang || navigator.language || '') ? 'ca' : 'es';
  const TEXT = {
    ca: {
      menu: 'Menú', mobile: 'Mòbil', saved: 'Hores desades', sent: 'Enviat',
      sentCheck: 'Enviat. Comprova el dia a l\u2019agenda',
      enter: 'Entra', title: 'Entra al teu quadern', show: 'Mostra', hide: 'Amaga',
      showPass: 'Mostra la contrasenya', hidePass: 'Amaga la contrasenya',
      note: 'App no oficial. Entres directament a empresaiformacio.org amb el teu compte de sempre.',
      details: 'Dades del dossier', hideDetails: 'Amaga les dades del dossier',
      settings: 'Configuració de l\u2019app'
    },
    es: {
      menu: 'Menú', mobile: 'Móvil', saved: 'Horas guardadas', sent: 'Enviado',
      sentCheck: 'Enviado. Comprueba el día en la agenda',
      enter: 'Entrar', title: 'Entra en tu cuaderno', show: 'Mostrar', hide: 'Ocultar',
      showPass: 'Mostrar la contraseña', hidePass: 'Ocultar la contraseña',
      note: 'App no oficial. Entras directamente en empresaiformacio.org con tu cuenta de siempre.',
      details: 'Datos del dossier', hideDetails: 'Ocultar los datos del dossier',
      settings: 'Ajustes de la app'
    }
  }[LANG];

  // qBid son iframes anidados: document > jspContainer > contentmain
  const outer = () => document.getElementById('jspContainer')?.contentDocument;
  const inner = () => outer()?.getElementById('contentmain')?.contentDocument;

  const seen = new WeakSet();
  const attached = new WeakSet();
  const edited = new WeakSet();
  const watched = new WeakSet();
  const systemDark = matchMedia('(prefers-color-scheme: dark)');

  let mobile = true;
  let dark = typeof window.qmDark === 'boolean' ? window.qmDark : systemDark.matches;
  let agendaUrl = '';

  const visible = el => el.getClientRects().length > 0;
  const normalize = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/\s+/g, ' ').trim();

  /* ---------- barra superior ---------- */

  const bar = document.createElement('div');
  bar.id = 'qmbar';
  document.body.append(bar);

  function barButton(text, action) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = text;
    b.onclick = action;
    bar.append(b);
    return b;
  }

  const menu = barButton('\u2630', () => outer()?.getElementById('sidebar')?.classList.toggle('qopen'));
  menu.setAttribute('aria-label', TEXT.menu);
  const title = barButton('Agenda', () => { forget(); goAgenda(); });
  title.className = 'qm-title';
  const toggle = barButton('Web', () => { forget(); mobile = !mobile; sync(); });

  function toast(text) {
    document.getElementById('qmtoast')?.remove();
    const t = document.createElement('div');
    t.id = 'qmtoast';
    t.setAttribute('role', 'status');
    t.textContent = text;
    document.body.append(t);
    setTimeout(() => t.remove(), 3500);
  }

  /* ---------- agenda ---------- */

  const agendaLink = () => [...outer()?.querySelectorAll('#sidebar a') || []]
    .find(a => /agenda$/i.test(a.textContent.trim()));

  function goAgenda() {
    const link = agendaLink();
    const frame = outer()?.getElementById('contentmain');
    if (link) link.click();
    else if (agendaUrl && frame) frame.contentWindow.location.href = agendaUrl;
    else history.back();
  }

  /* ---------- volver a la agenda al guardar ---------- */

  const SAVE = /(?:^|\s)(?:emmagatzemar|desar|guardar)$/;
  const OK = /(?:desa[td]|guarda[td]|emmagatzema[td]|registra[td]|actualitza[td]|modifica[td]|grava[td]|realitza[td]|realizad)[aeo]?s?\b/;
  const KO = /\b(?:errors?|incorrect[eao]s?|caduca(?:t|da|do)|obligatori[ao]?s?|invalid[ao]?s?|excedi[td][ao]?|supera(?:t|do|da)?|falt[ae]n?|fallo|failed)\b|\bno (?:s.ha|se ha|es pot|se puede|pot|puede)/;
  const NOTICES = '[role=alert],[role=status],[role=alertdialog],.ui-dialog,.alert,.toast,.error,.success,' +
    '.ui-state-error,.ui-state-highlight,.modal.in,.modal.show,.bootbox,.noty_text,.missatge,.message,.msg_ok,' +
    '[id*=missatge i],[id*=message i]';
  const ERRORS = '.has-error,.alert-danger,.alert-error,.ui-state-error,[aria-invalid=true]';
  const DIALOGS = '.ui-dialog,.modal.in,.modal.show,[role=alertdialog]';

  let saving = null;
  let timer = 0;

  const dayForm = d => d?.querySelector('#workingForm [id^=activitat] select');
  const hoursOf = d => [...d.querySelectorAll('[id^=activitat] select')].filter(s => s.id);
  const errorCount = d => d ? [...d.querySelectorAll(ERRORS)].filter(visible).length : 0;

  function notices() {
    const list = [];
    for (const d of [inner(), outer()]) {
      for (const el of d?.querySelectorAll(NOTICES) || []) {
        const text = visible(el) && el.innerText?.trim();
        if (text) list.push(normalize(text).slice(0, 450));
      }
    }
    return list;
  }

  function forget() {
    saving = null;
    clearInterval(timer);
  }

  function startSaving(d) {
    forget();
    saving = {
      doc: d,
      hours: hoursOf(d).map(s => [s.id, s.value]),
      notices: notices(),
      errors: errorCount(d),
      until: Date.now() + 30000,
      answered: 0,
      confirmed: false
    };
    timer = setInterval(checkSaved, 200);
  }

  function answer(ok) {
    if (!saving) return;
    if (ok) saving.answered = saving.answered || Date.now();
    else forget();
  }

  function heard(text) {
    if (!saving) return;
    const t = normalize(String(text));
    if (KO.test(t)) forget();
    else if (OK.test(t)) saving.confirmed = true;
  }

  function checkSaved() {
    if (!saving) return;
    if (Date.now() > saving.until || outer()?.getElementById('loginForm')) return forget();

    const d = inner();
    if (!d?.body || d.readyState !== 'complete' || !outer().getElementById('sidebar')) return;

    const reloaded = d !== saving.doc;
    const arrived = !!d.getElementById('monthView');
    for (const text of notices()) if (!saving.notices.includes(text)) heard(text);
    if (!saving) return;
    if (errorCount(d) > (reloaded ? 0 : saving.errors)) return forget();

    if (reloaded && !arrived && dayForm(d)) {
      // si vuelve el mismo día con otras horas es que no las ha guardado
      const now = new Map(hoursOf(d).map(s => [s.id, s.value]));
      if (saving.hours.some(([id, value]) => now.get(id) !== value)) return forget();
    }
    if (reloaded) answer(true);
    if (!saving.answered && !saving.confirmed) return;

    const dialog = [d, outer()].some(x => [...x.querySelectorAll(DIALOGS)].some(visible));
    if (dialog) return;
    if (!saving.confirmed && Date.now() - saving.answered < 700) return;

    const confirmed = saving.confirmed;
    forget();
    if (!arrived && window.qmBack === false) return toast(confirmed ? TEXT.saved : TEXT.sent);
    if (!arrived) goAgenda();
    toast(confirmed ? TEXT.saved : TEXT.sentCheck);
  }

  // Los avisos y peticiones de la propia página dicen si ha ido bien
  function listenPage(d) {
    const w = d.defaultView;
    if (!w || w.qmListening) return;
    w.qmListening = true;

    const alert = w.alert;
    w.alert = function (text) {
      heard(text);
      return alert.call(w, text);
    };
    const confirm = w.confirm;
    w.confirm = function (text) {
      const yes = confirm.call(w, text);
      if (!yes) forget();
      return yes;
    };

    const { open, send } = w.XMLHttpRequest.prototype;
    w.XMLHttpRequest.prototype.open = function (method, ...rest) {
      this.qmPost = /^post$/i.test(method);
      return open.call(this, method, ...rest);
    };
    w.XMLHttpRequest.prototype.send = function (...args) {
      if (saving && this.qmPost) {
        const current = saving;
        this.addEventListener('loadend', () => {
          if (saving !== current) return;
          let body = '';
          try { body = this.responseText; } catch { }
          const rejected = /"error"\s*:\s*"?true/i.test(body);
          answer(this.status >= 200 && this.status < 400 && !rejected);
        });
      }
      return send.apply(this, args);
    };
  }

  /* ---------- inicio de sesión ---------- */

  function improveLogin(d) {
    const form = d.getElementById('loginForm');
    if (!form || form.querySelector('.qm-eye')) return;

    const user = form.querySelector('[name=username]');
    const pass = form.querySelector('[name=password]');
    const enter = form.querySelector('button[onclick*=validarLogin]');
    if (!user || !pass || !enter) return;

    user.autocomplete = 'username';
    user.setAttribute('autocapitalize', 'none');
    user.setAttribute('autocorrect', 'off');
    user.spellcheck = false;
    user.enterKeyHint = 'next';
    pass.autocomplete = 'current-password';
    pass.enterKeyHint = 'go';
    enter.setAttribute('aria-label', TEXT.enter);
    enter.dataset.qmLabel = TEXT.enter;
    form.dataset.qmTitle = TEXT.title;

    const eye = d.createElement('button');
    eye.type = 'button';
    eye.className = 'qm-eye';
    eye.textContent = TEXT.show;
    eye.setAttribute('aria-label', TEXT.showPass);
    eye.onclick = () => {
      const show = pass.type === 'password';
      pass.type = show ? 'text' : 'password';
      eye.textContent = show ? TEXT.hide : TEXT.show;
      eye.setAttribute('aria-label', show ? TEXT.hidePass : TEXT.showPass);
    };
    pass.parentElement.classList.add('qm-pass');
    pass.after(eye);

    user.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); pass.focus(); }
    });
    pass.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); enter.click(); }
    });

    const note = d.createElement('p');
    note.className = 'qm-note';
    note.textContent = TEXT.note;
    form.append(note);
  }

  /* ---------- cada documento ---------- */

  function attach(d) {
    if (attached.has(d)) return;
    attached.add(d);
    improveLogin(d);
    if (d === inner()) listenPage(d);

    d.addEventListener('click', e => {
      if (!mobile) return;
      const b = e.target.closest?.('button,input[type=submit],input[type=button],.btn,a');
      if (!b) return;
      const text = normalize(b.textContent.trim() || b.value || '').replace(/^[^a-z]+/, '');
      const disabled = b.matches(':disabled,.disabled,[aria-disabled=true]');
      if (d === inner() && dayForm(d) && SAVE.test(text) && !disabled) startSaving(d);
      else if (!b.closest(DIALOGS) && (b.closest('#sidebar') || b.matches('a,.btn-danger'))) forget();
    }, true);

    for (const type of ['change', 'input']) {
      d.addEventListener(type, e => {
        if (!e.isTrusted) return;
        edited.add(d);
        forget();
      }, true);
    }
    d.addEventListener('invalid', forget, true);
  }

  const isCompact = () => window.qmCompact !== false;
  const CONTROLS = 'input:not([type=hidden]),select,textarea,button,.btn,.alert,img[title]';

  const MAX_HOURS = /^\s*(hores|horas)\s+m[aàá]xim/i;

  // La vista compacta empieza en «Hores màximes»: todo lo anterior se pliega
  function beforeMaxHours(d, hours) {
    const anchor = [...d.body.querySelectorAll('*')].find(el =>
      MAX_HOURS.test(el.textContent) && ![...el.children].some(c => MAX_HOURS.test(c.textContent)));
    if (!anchor || !(anchor.compareDocumentPosition(hours) & 4 || anchor.contains(hours))) return null;
    const found = [];
    for (let el = anchor; el.parentElement && el !== d.body; el = el.parentElement) {
      for (const sibling of el.parentElement.children) {
        if (sibling === el) break;
        if (!sibling.matches('script,style,.qm-expand') && sibling.innerText?.trim()) found.push(sibling);
      }
    }
    return { anchor: anchor.closest('.form-group,.row') || anchor, found };
  }

  // Bloques con datos del dossier (sin campos) que hay antes de las horas
  function dossierInfo(d, hours) {
    const found = [];
    const keep = el => /\b(data|fecha|hores|horas|total)\b/i.test(el.innerText) && el.innerText.length < 80;
    const collect = (el, depth) => {
      if (el.matches('script,style,.panel-heading,.card-header') || !el.innerText?.trim() || keep(el)) return;
      if (!el.matches(CONTROLS) && !el.querySelector(CONTROLS)) return found.push(el);
      if (depth < 3) for (const child of el.children) collect(child, depth + 1);
    };
    for (let el = hours; el && el.parentElement && el !== d.body; el = el.parentElement) {
      for (const sibling of el.parentElement.children) {
        if (sibling === el) break;
        collect(sibling, 0);
      }
    }
    return found;
  }

  function updateHours(d) {
    let minutes = 0;
    for (const select of d.querySelectorAll('#workingForm [id^=activitat] select')) {
      const text = select.selectedOptions[0]?.textContent || '';
      const time = text.match(/(\d+):(\d{2})/);
      if (time) minutes += time[1] * 60 + +time[2];
      select.closest('[id^=activitat]')?.classList.toggle('qm-filled', select.selectedIndex > 0);
    }
    const total = d.querySelector('.qm-total');
    if (total) total.textContent = `Total: ${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')} h`;
  }

  function tidyDay(d) {
    const first = dayForm(d);
    if (!first) return;
    const box = first.closest('.panel-body');
    if (box) {
      for (const el of box.children) {
        if (el.matches('.form-group') && !el.querySelector('input,select,textarea,button,a') &&
            /^\d+\.\s/.test(el.innerText.trim())) el.classList.add('qm-section');
      }
    }

    const footer = first.closest('.panel')?.querySelector('.panel-footer');
    if (footer && !footer.querySelector('.qm-total')) {
      const total = d.createElement('span');
      total.className = 'qm-total';
      footer.prepend(total);
      d.addEventListener('change', e => {
        if (e.target.closest?.('[id^=activitat]')) updateHours(d);
      });
    }
    updateHours(d);

    if (d.querySelector('.qm-expand')) return;
    const hours = first.closest('.panel') || box || first;
    const start = beforeMaxHours(d, hours);
    const extra = start ? start.found : dossierInfo(d, hours);
    if (!extra.length) return;

    const b = d.createElement('button');
    b.type = 'button';
    b.className = 'qm-expand';
    b.qmOpen = open => {
      for (const el of extra) el.classList.toggle('qm-info', !open);
      b.textContent = open ? TEXT.hideDetails : TEXT.details;
      b.setAttribute('aria-expanded', String(open));
      b.qmIsOpen = open;
    };
    b.onclick = () => b.qmOpen(!b.qmIsOpen);
    (start ? start.anchor : extra[0]).before(b);
    b.qmOpen(!isCompact());
  }

  /* ---------- agenda y modo oscuro ---------- */

  const DAY_COLORS = {
    '255,255,0': 'qm-baixa',
    '127,255,0': 'qm-festa',
    '251,196,196': 'qm-pendent',
    '220,20,60': 'qm-medica',
    '169,169,169': 'qm-info-day'
  };

  const rgba = text => (text.match(/[\d.]+/g) || [0, 0, 0, 0]).map(Number);

  function tidyLegend(d) {
    const old = d.querySelector('.my-legend:not(.qm-legend-old)');
    if (!old || !d.getElementById('monthView')) return;
    const days = [...old.querySelectorAll('*')]
      .map(el => DAY_COLORS[rgba(d.defaultView.getComputedStyle(el).backgroundColor).slice(0, 3)])
      .filter(Boolean);
    const labels = [];
    const walker = d.createTreeWalker(old, 4);
    while (walker.nextNode()) {
      const text = walker.currentNode.data.replace(/\s+/g, ' ').trim();
      if (text) labels.push(text);
    }
    if (!days.length || days.length !== labels.length) return;

    const legend = d.createElement('div');
    legend.className = 'qm-legend';
    labels.forEach((text, i) => {
      const item = d.createElement('span');
      const dot = d.createElement('i');
      dot.className = days[i];
      item.append(dot, text);
      legend.append(item);
    });
    old.classList.add('qm-legend-old');
    old.after(legend);
  }

  function luminance([r, g, b]) {
    const [x, y, z] = [r, g, b].map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
    return .2126 * x + .7152 * y + .0722 * z;
  }

  // qBid tiene muchos fondos blancos sueltos: en oscuro se buscan y se cambian uno a uno
  function darken(d) {
    const MARKS = ['qm-surface', 'qm-light-text', 'qm-dark-text'];
    for (const el of d.querySelectorAll(MARKS.map(m => '.' + m).join())) el.classList.remove(...MARKS);
    if (!mobile || !dark) return;

    const style = el => d.defaultView.getComputedStyle(el);
    const all = [...d.body.querySelectorAll('*')].filter(el =>
      !el.closest('#agendadiv,.qm-legend,.my-legend,svg,script,style') && visible(el));

    const pale = all.filter(el => {
      const [r, g, b, a = 1] = rgba(style(el).backgroundColor);
      return a > .5 && Math.min(r, g, b) > 200 && Math.max(r, g, b) - Math.min(r, g, b) < 12;
    });
    for (const el of pale) el.classList.add('qm-surface');

    const background = el => {
      for (; el; el = el.parentElement) {
        const c = rgba(style(el).backgroundColor);
        if ((c[3] ?? 1) > .5) return c;
      }
      return [15, 27, 35];
    };
    const marks = [];
    for (const el of all) {
      if (![...el.childNodes].some(n => n.nodeType === 3 && n.data.trim())) continue;
      const back = luminance(background(el));
      const text = luminance(rgba(style(el).color));
      const contrast = (Math.max(back, text) + .05) / (Math.min(back, text) + .05);
      if (contrast < 4) marks.push([el, back < .2 ? 'qm-light-text' : 'qm-dark-text']);
    }
    for (const [el, mark] of marks) el.classList.add(mark);
  }

  function watch(d) {
    if (watched.has(d)) return;
    watched.add(d);
    let wait = 0;
    new MutationObserver(() => {
      clearTimeout(wait);
      wait = setTimeout(() => { tidyLegend(d); darken(d); }, 80);
    }).observe(d.body, { childList: true, subtree: true });
  }

  function setViewport() {
    let meta = document.querySelector('meta[name=viewport]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'viewport';
      document.head.append(meta);
    }
    if (!meta.hasAttribute('data-qm')) meta.setAttribute('data-qm', meta.content || 'width=980');
    meta.content = mobile ? 'width=device-width, initial-scale=1, maximum-scale=5' : meta.getAttribute('data-qm');
  }

  function apply(d) {
    if (!d?.head || !d.body) return;
    let style = d.getElementById('qmstyle');
    if (!style) {
      style = d.createElement('style');
      style.id = 'qmstyle';
      style.textContent = CSS;
      d.head.append(style);
    }
    d.documentElement.classList.toggle('qm', mobile);
    d.documentElement.classList.toggle('qm-dark', mobile && dark);
    style.media = mobile ? 'all' : 'not all';
    attach(d);
    if (mobile) tidyDay(d);
    if (d === inner()) {
      if (mobile) tidyLegend(d);
      darken(d);
      watch(d);
    }
    for (const b of d.querySelectorAll('.qm-expand,.qm-eye,.qm-note,.qm-legend,.qm-total')) b.hidden = !mobile;
    if (d === document) setViewport();

    for (const f of d.querySelectorAll('iframe#jspContainer,iframe#contentmain')) {
      if (!seen.has(f)) {
        seen.add(f);
        f.addEventListener('load', sync);
      }
      try { apply(f.contentDocument); } catch { }
    }
  }

  function setupSidebar(side) {
    if (seen.has(side)) return;
    seen.add(side);
    const d = side.ownerDocument;
    const shade = d.createElement('div');
    shade.id = 'qmshade';
    shade.onclick = () => side.classList.remove('qopen');
    d.body.append(shade);
    for (const el of side.querySelectorAll('button,label,a,span,div')) {
      const text = el.textContent.replace(/^[^a-z]+/i, '').trim();
      if (!el.closest('#menu_items') && !el.querySelector('a,button,ul') && /^men[uú\\]/i.test(text)) {
        el.classList.add('qm-hide');
      }
    }
    const list = side.querySelector('#menu_items');
    if (window.qmApp && list) {
      const item = d.createElement('li');
      const link = d.createElement('a');
      link.href = '#';
      link.textContent = TEXT.settings;
      link.onclick = e => {
        e.preventDefault();
        location.href = 'quaderngo:configuracio';
      };
      item.append(link);
      // el último es siempre salir
      list.insertBefore(item, list.lastElementChild);
    }
    side.addEventListener('click', e => {
      if (e.target.closest('a:not([data-toggle]):not([data-bs-toggle])')) side.classList.remove('qopen');
    });
  }

  function sync() {
    const side = outer()?.getElementById('sidebar');
    if (side) setupSidebar(side);
    if (!mobile) side?.classList.remove('qopen');

    const month = !!inner()?.getElementById('monthView');
    if (month) {
      const url = inner().URL;
      if (url.startsWith(BASE + '/sBid/')) agendaUrl = url;
    }
    bar.className = mobile ? '' : 'qm-web';
    menu.hidden = !side || !mobile;
    title.hidden = !mobile;
    title.textContent = !side ? 'Quadern Go' : month ? 'Agenda' : '\u2039 Agenda';
    title.disabled = !side || month;
    toggle.textContent = mobile ? 'Web' : TEXT.mobile;
    apply(document);
    checkSaved();
  }

  // La app lo consulta antes de actualizarse
  window.qmBusy = () => !!saving || [outer(), inner()].some(d => d && edited.has(d));
  window.qmSetCompact = value => {
    window.qmCompact = value;
    for (const b of inner()?.querySelectorAll('.qm-expand') || []) b.qmOpen?.(!value);
  };
  window.qmSetDark = value => { dark = value; sync(); };
  if (typeof window.qmDark !== 'boolean') {
    systemDark.addEventListener('change', e => window.qmSetDark(e.matches));
  }

  // La barra se ve también en modo web, por eso va fuera de quadern.css
  const barStyle = document.createElement('style');
  barStyle.textContent = `
    #qmbar{position:fixed;inset:0 0 auto;height:50px;padding:0 6px;z-index:2147483647;display:flex;align-items:center;background:#10395a;color:#fff;box-sizing:border-box}
    #qmbar button{border:0;background:transparent;color:#fff;font:600 15px system-ui;padding:0 12px;height:46px;border-radius:10px}
    #qmbar button:active{background:#ffffff24}
    #qmbar button[hidden]{display:none}
    #qmbar .qm-title{flex:1;text-align:left;font-size:17px}
    #qmbar.qm-web{inset:auto 4px 4px auto;height:auto;padding:0;border-radius:12px}
    .qm-dark #qmbar{background:#0c1a24}
    #qmtoast{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:2147483647;width:max-content;max-width:calc(100% - 32px);box-sizing:border-box;padding:13px 18px;border-radius:14px;background:#10395a;color:#fff;font:600 15px/1.35 system-ui;box-shadow:0 6px 22px #0005}
    .qm-dark #qmtoast{background:#d5efe9;color:#0a2b28}`;
  document.head.append(barStyle);

  sync();
})();
