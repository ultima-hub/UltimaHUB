window.addEventListener('DOMContentLoaded', () => {
  const style = document.createElement('style');

style.textContent = `body{background:#fff;font-size:14px!important;font-family:sans-serif!important;color:#000;-webkit-text-stroke:0.3px!important;letter-spacing:0.02em!important;font-weight:400!important}


*:not(.fad):not(.fab):not(i) {font-family:sans-serif!important;-webkit-text-stroke:0.3px!important;letter-spacing:.02em!important;font-weight:400!important;}

.page-bar-button.iconed.share-button {
  display: none!important;
}

.item__values{font-family:sans-serif!important;-webkit-text-stroke:0.3px!important;letter-spacing:.02em!important;font-weight:400!important;font-style:normal!important;}

.left-sidebar, .r17cv5na4x8s6kv9c, .rfp5uex57px6finqi, .head, .navigator__story{display:none!important;}

.content-with-sidebar{border-left:1px solid #f1f5f9 !important;}

.tv-ticker-item-tape{font-family:sans-serif!important;font-stylr:normal!important;}
.market-quotes-widget__field--name-row-cell a{font-family:sans-serif!important;font-style:normal!important;}

.market-quotes-widget__field--name-width.market-quotes-widget__field--name-row-cell {
  font-family: sans-serif !important;
}

.market-quotes-widget__field--row-cell {
  font-family: sans-serif !important;
}

.market-quotes-widget__field--header-text {
  font-family: sans-serif !important;
  color: #000 !important;
}

.market-quotes-widget__row--group:before {
  background: #f0f6f9 !important;
}

.market-quotes-widget__row--group {
  color: #000 !important;
}

.market-quotes-widget {
  --divider-color: transparent !important;
}

.s-header .c-nav__container {
  display: none !important;
}

.s-header {
  display: none !important;
}

.content-zone {
  margin-top: 20px !important;
}

.page-body .sidebar-column {
  display: none !important;
}

.advertiser-disclosure-container {
  display: none !important;
}

.page-body .main-column .content-column .bottom-box {
  display: none !important;
}

.footer .footer-container {
  display: none !important;
}

.bot-widget-bubble {
  display: none !important;
}

.page-body .main-column .content-column h1 {
  line-height: 1.25 !important;
  font-size: 48px !important;
}

.sticky-cta-container .sticky-cta-content, .sticky-cta-container .close-btn, .sticky-cta-container{display:none!important;}

.previewer .previewer-content{display:none!important;}



button.mat-focus-indicator.ta-icon-button.mat-stroked-button.mat-button-base.ng-star-inserted{border:0!important;padding:5px!important;min-width:auto!important;font:inherit!important;font-family:"Font Awesome 5 Duotone";}
.mat-button-focus-overlay{background:transparent!important;}
.total_title{font-weight:400!important;-webkit-text-stroke:0.8px!important}
a.brs-link{text-decoration:none!important;border-bottom:0!important}
input,textarea,select,button{font:14px sans-serif!important;letter-spacing:.015em}
.trading{border-radius:16px!important;background:#f5f8fc!important}
.wrapper{background:#fff!important;height:100vh!important;overflow:hidden!important}
.el-table_header-wrapper th.el-table_cell .cell{color:#000!important}
.platform_tag{padding:3px 6px!important;font-size:12px!important;line-height:1.25!important;color:#000!important;border-radius:3px!important;background-color:#f5f5f9!important}
.login-wrapper[data-v-4c72cd6b],.wrapper_con[data-v-4c72cd6b]{font-family:sans-serif!important;letter-spacing:.015em!important}

.mat-app-background{background:#fff!important;color:#000!important;}
.st-dark-theme .mat-app-background,.st-dark-theme.mat-app-background{background:#000;color:#fff!important}

.ta-card__indicator-value, .ta-summary-view{font-family:sans-serif!important;font-weight:400!important;}
.brs-page-title--with-actions .brs-page__actions button{font-family:sans-serif!important;font-size:15px;letter-spacing:.015em!important}
.mat-button,.mat-icon-button,.mat-stroked-button,.mat-flat-button{letter-spacing:.015em!important;font-size:15px}
mat-icon.mat-icon.notranslate.material-icons.mat-icon-no-color.ng-tns-c92-0, mat-icon.mat-icon.notranslate.material-icons.mat-icon-no-color.ng-tns-c92-1{font-family:"Material Icons"!important;}
i.fa.fa-chevron-right.ng-star-inserted{font-family:"Font Awesome 5 Pro"!important;}
.mat-chip.mat-standard-chip{background-color:#f5f6f9!important;color:#0d0e0f!important}
.brs-modal--page-inline{border:1px solid #0023660f!important;border-radius:12px!important}
.brs-list__headline{border-top:1px solid #0023660f!important;border-bottom:1px solid #0023660f!important}
.brs-list__entry{border-top:1px solid #0023660f!important}
.brs-list__entry>span:first-of-type{min-width:5rem;text-align:left!important;color:#000!important}
.brs-list__entry>span:last-child{text-align:right;color:#000}
.brs-tag{border-radius:.5rem;font-size:smaller;font-weight:400!important;padding:.15rem .65em;background-color:#0d0e0f!important;color:#fff!important}
.brs-modal--extended .brs-modal-extension__content:after{border-right:1px solid #0023660f!important}
.brs-list__headline>span{text-transform:capitalize;font-size:15px!important;font-weight:400!important;opacity:1;color:#0d0e0f!important}
.mat-form-field-label,.mat-hint{color:#87909f!important}
.mat-button,.mat-raised-button,.mat-icon-button,.mat-stroked-button,.mat-flat-button,.mat-fab,.mat-mini-fab{font-size:15px!important}
.mat-tab-label,.mat-tab-link{color:#87909f!important}
.mat-tab-label:focus:not(.mat-tab-disabled){color:#0d0e0f!important}
.ta-card__indicator{background:#f5f8fc!important}
.ta-card{border:1px solid #0023660f!important}
.mat-button,.mat-icon-button,.mat-stroked-button,.mat-flat-button{border-radius:20px!important;font-size:16px!important}
.st-dark-theme .mat-flat-button.mat-primary,.st-dark-theme .mat-raised-button.mat-primary,.st-dark-theme .mat-fab.mat-primary,.st-dark-theme .mat-mini-fab.mat-primary{color:#fff!important;font-size:16px!important}
.st-light-theme .mat-flat-button.mat-primary,.st-light-theme .mat-raised-button.mat-primary,.st-light-theme .mat-fab.mat-primary,.st-light-theme .mat-mini-fab.mat-primary{color:black!important;font-size:16px!important}
.st-dark-theme .mat-app-background,.st-dark-theme.mat-app-background{background:#000!important;color:#fff!important}
.st-dark-theme.brs-list__entry>span:last-child{color:#fff!important}
main.brs-main.brs-main--center{background:transparent!important}
.mat-form-field-flex.ng-tns-c59-20{background:#edf2f7!important;border:0!important;outline:none!important}
.mat-form-field-outline.ng-tns-c59-20.ng-star-inserted{color:transparent!important}
.mat-form-field-flex.ng-tns-c59-22{background:#edf2f7!important}
.mat-form-field-outline.ng-tns-c59-22.ng-star-inserted{color:transparent!important}
.mat-form-field-flex.ng-tns-c59-23{background:#edf2f7!important}
.mat-form-field-outline.ng-tns-c59-23.ng-star-inserted{color:transparent!important}
button.mat-focus-indicator.mat-flat-button.mat-button-base.mat-primary{background:#000!important;color:#fff!important;box-shadow:none!important;border-radius:46px!important;}
a.brs-link{text-decoration:none!important;border-bottom:0px!important}
.brs-header{border:0px!important;background:transparent!important}
.mat-app-background{background:#fff!important;color:#000!important}
.st-login-modal{margin:1rem auto 2rem!important;}
i[class^="fad"]:before, i[class*=" fad"]:before{font-family:"Font Awesome 5 Duotone";}


.mat-form-field-appearance-outline .mat-form-field-outline, .mat-form-field-appearance-outline .mat-form-field-outline-thick{border-radius:10px!important;color:transparent!important;box-shadow:0 0 20px 0px #f1f5fa!important;border:0!important;}
.brs-modal--extended {box-shadow:0 0 20px 0px #f1f5fa!important;border:0px!important;}
.brs-modal--page-inline{border:0px!important;}
.mat-caption.st-broker-account-registration.ng-star-inserted {
  line-height: 1.1 !important;
  width: 90% !important;
  font-size: 12px !important;
  margin: 0 auto !important;
}
    
 .mat-form-field-appearance-outline.mat-form-field-disabled .mat-form-field-outline {
  color: transparent!important;
  box-shadow: 0 0 20px 0px #f1f5fa!important;
  border:0px!important;
  border-radius: 10px !important;
}  
    
.brs-modal--extended .brs-modal-extension__content:after{border-right:1px dotted #e5e7eb!important;}
.brs-modal--page-inline{border-radius:30px!important;box-shadow:0 0 20px 0px #f1f5fa!important;border:0px!important;}
.brs-modal__headline{padding:1.5rem 0 1rem!important;}
.brs-app .st-app-logo{margin-top:20px!important;}
.st-login-modal{margin:1rem auto 2rem!important;}
.mat-form-field-label, .mat-hint{color:#000!important;}

.copyright.svelte-n37jxn a.svelte-n37jxn{text-decoration:none!important}
input.svelte-mtorg2.svelte-mtorg2{line-height:2.2!important}
.recovery.svelte-dl5boa.svelte-dl5boa{font-size:11px!important;padding-left:10px!important}
.recovery.svelte-dl5boa button.svelte-dl5boa{font-size:11px!important}
.copyright.svelte-n37jxn.svelte-n37jxn{font-size:11px!important}
span.svelte-88hw29.svelte-88hw29{font-size:11px!important;color:#808080!important}
span.svelte-88hw29.svelte-88hw29:after{background:#001aff!important}
.footer.svelte-1c39qse{align-self:flex-start}
a#made-with{display:none!important}
.js-copyright-label{display:none!important}
.product_box .inner{width:800px!important;height:600px!important}
.tv-embed-widget-wrapper__body{width:1200px!important;height:60%!important;margin:0 auto!important}
.tv-widget-watch-list__chart{height:280px!important}
.tv-site-table{height:auto!important}
span#dateInterval,.name{font-family:sans-serif!important;letter-spacing:.015em!important}
.table .title{background:#0e0f11!important;color:#fff!important;border-bottom:0 solid #ccc!important;border-top:0 solid #ccc!important;height:28px!important;line-height:28px!important;text-align:left!important;padding-left:10px!important;font-size:12px!important;font-family:sans-serif!important;letter-spacing:.015em!important}

.table .title.current-day{background:#001aff!important}
.item.odd-day{background:#f5f8fc!important}
.col.col-event{color:#1a1a1a!important;font-size:12px!important;letter-spacing:.015em!important}
.name{color:#1a1a1a!important;font-size:12px!important;letter-spacing:.015em!important;vertical-align:middle!important}
.table .item .col-event a{color:#1a1a1a!important;font-size:12px!important;letter-spacing:.015em!important}
.importance.low{border-color:#dadada!important}
.importance.medium{border-color:#f3bd24!important}
.importance.high{border-color:#ea4144!important}
.col.col-time__value{color:#1a1a1a!important;font-size:12px!important;letter-spacing:0em!important;padding:0 0 0 0!important}
.icon-flag{margin:2px 5px 0 0!important;vertical-align:middle!important}
.header-table .group-right>div,.table .item .group-right>div{text-align:right!important;font-size:12px!important;border-bottom:0!important}
.header-table .col-forecast,.table .item .col-forecast{color:#1a1a1a!important}
.prev-revised{border-bottom:0!important}
.header-table .col-time{padding:0 0 0 10px!important;font-size:12px!important;color:#1a1a1a!important}
.header-table .col-event{padding-left:10px!important}
.header-table .col-currency{padding-left:20px!important;font-size:12px!important;color:#1a1a1a!important}
.header .filters{border-bottom:0!important;font-size:13px!important;color:#1a1a1a!important}
.header-table .col-actual,.table .item .col-actual{font-size:12px!important;color:#1a1a1a!important}
.header .filters .date-interval .value,.header .filters .time .time-zone{border-bottom:0px!important}
.footer__wrapper{display:none!important}
.tv-widget-watch-list__chart{height:200px!important}
.tv-site-table{height:200px!important}
.tv-embed-widget-wrapper{height:800px!important}
.tv-embed-widget-wrapper__body{height:auto!important;margin-top:20px;border-color:transparent!important}


input::placeholder {color:#000 !important;}

.trading_banner.white_banner{display:none;}
.join_now, .start_trading_video, .footer, .footer_help_tips, .footer_live_chat{display:none;}
.trading_calculator_content{padding:0px 0!important;}
.trading_calculator_content{background:#fff!important;}
.calculator_top li{font-size:24px!important;}
.calculator_content .calculator_box form{background:#f5f8fd!important;}
.calculator_content .calculator_box form .row select, .calculator_content .calculator_box form .row input{padding:12px 15px!important;}
.calculator_content .calculator_box form .row select, .calculator_content .calculator_box form .row input{font-size:16px!important;background:#fff!important;border-radius:6px!important;border-bottom:0px!important;color:#000!important;}
.calculator_content .calculator_box form .row select{background:#fff!important;border-radius:6px!important;}
.calculator_content .calculator_box form .row .calculation_button{background:#C9FF2F!important;}
.calculator_content .calculator_box form .row label{margin-bottom:15px!important;font-size:12px!important;}
.row:nth-of-type(1)::after, .row:nth-of-type(2)::after, .row:nth-of-type(3)::after, .row:nth-of-type(5)::after, .row:nth-of-type(6)::after{width:18px!important;left:600px!important;top:40px!important;}
.calculator_content .calculator_box form .row .calculation_button{font-size:24px!important;}
.row:nth-child(5){padding:0 40px 40px!important;}
input::placeholder{font-size:13px!important;}
.header_menu_content{background:rgba(0, 0, 0, 1)!important;backdrop-filter:blur(5px);}

.header_nav{max-width:800px!important;}
.header_nav a{font-size:16px!important;color:#fff!important;}
.header_nav .nav_title > a{padding:5px 0px 5px 5px!important;width:auto!important;}
.header_nav .nav_title > a:hover{background:transparent!important;color:#cbfe42!important;}
.header_nav .nav_title.inter_milan_nav{max-width:initial!important;width:auto!important;}
.header_menu_content .act_button{background:#fff!important;color:#000!important;max-width:167px!important;border:0!important;}
.header_menu_content .act_button span{padding:15px 0 15px 16px!important;font-size:16px!important;line-height:1!important;border:0!important;}
.header_menu_content .login{background:#C9FF2F!important;color:#000!important;}
.header_menu_content .act_button .button_ico{padding:15px 15px 15px 15px!important;}
.header_nav .nav_title.partnership_nav ul{width:200px!important;}
.trading_banner.green_banner{display:none!important;}

.header_nav .nav_title ul{background:rgba(0, 0, 0, 1)!important;backdrop-filter:blur(5px);}
.header_nav .nav_title ul li a{font-size:13px!important;color:#fff!important;}
.calculator_top li{color:#111!important;}
.calculator_top li.active{color:#0120cf!important;-webkit-text-stroke:1px!important;}
.calculator_content .calculator_box form .row input, .calculator_content .calculator_box form .row select{font-size:14px!important;}
.calculator_content .calculator_box.calculator4 form .row:nth-child(6){background:#f5f8fd!important;}
.notice{margin-top:0px!important;margin-bottom:20px!important;font-size:14px!important;color:#000;line-height:1.5;-webkit-text-stroke:0.1px!important;}

label{-webkit-text-stroke:0.3px!important;}
select, input, button, textarea{font-family:sans-serif!important;letter-spacing:.015em!important}
.ta-summary-view{font-size:13px!important;}
.ta-card__name a {line-height: 1 !important;font-size: 13px !important;}
span.mat-headline.ta-widget-title__nickname{-webkit-text-stroke:1.8px !important;letter-spacing:0em!important;line-height:1.6;font-size:22px!important;}
img.mat-tooltip-trigger.ng-star-inserted {height:28px!important;margin-top:4px!important;margin-left:2px !important;}

li.faq-title{-webkit-text-stroke:0.8px !important;}

.article-content{font-size:28px!important;font-weight:600!important;-webkit-text-stroke:0px!important;color:#000;letter-spacing:0em!important;margin-top:0;margin-bottom:25px!important;}

.header-content.svelte-8lf3xu.svelte-8lf3xu{background:#000!important;color:#fff!important;}
.close.svelte-8lf3xu.svelte-8lf3xu{background:#ff1100!important;color:#fff!important;}

div#footer {
  display: none !important;
}

.item.odd-day {
  background: #f5f8fc !important;
}

.title.current-day {
  background: #0027ff !important;
  border: 0 !important;
  color: #fff !important;
}

.table .title {
  background: #000!important;
  border: 0px !important;
  text-align: left !important;
  padding-left: 10px !important;
  color: #fff !important;
}

.header .filters .date-interval .value {
  border-bottom: 0px !important;
}

.header .filters {
  border-bottom: 0px !important;
}

span#currentTime {
  border-bottom: 0px !important;
}

.header .filters .time .time-zone {
  border-bottom: 0px !important;
}

span.importance.low {
  background: #ebe7ef !important;
  border-color: #ebe7ef !important;
}

.header-table, .table .item {
  color: #000 !important;
}

.prev-revised {
  border-bottom: 0px !important;
}

a.promotions_end {
  background: rgb(245 248 252 / 85%) !important;
}

.pack_your {
  background: #f5f8fc!important;
}

.material-icons{font-family:"Material Icons"!important;}
.navigation-container.svelte-sh6d9r {
  background: #111 !important;
}

main.page-container.svelte-sh6d9r {
  background: #111 !important;
}
input.svelte-rg26q6.svelte-rg26q6::placeholder{color:#a1a1a6!important;}

.navigation-container.svelte-sh6d9r {
  background: #111 !important;
}

main.page-container.svelte-sh6d9r {
  background: #111 !important;
}

span.multiline-clamp__text.svelte-1a7gcr6 {
  color: #fff !important;
}

.stats__main.svelte-1rwyjxh {
  color: #fff !important;
}

p.content.svelte-1ji3yu5 {
  color: #fff !important;
}

p.svelte-1lzdwrg {
  color: #fff !important;
}

h2.svelte-17u2ci6 {
  color: #fff !important;
}

li.svelte-17u2ci6 {
  color: #fff !important;
}

p.svelte-1n960iu {
  color: #fff !important;
}

p.svelte-1n960iu {
  color: #fff !important;
}

.styled-text.svelte-1a9curd {
  color: #fff !important;
}

h3.svelte-3i89sk {
  color: #fff !important;
}

span#platform-selector-text {
  color: #fff !important;
}

summary.svelte-lyqho4{
  color: #fff !important;
}

.numbers__count.svelte-1rwyjxh{
  color: #fff !important;
}

.login-form-right[data-v-d56061d1] .el-tabs .el-tabs__nav-scroll {
        background: #fff !important;
        padding: 0px!important;
        border-radius: 8px!important;
        border: 2px solid #f1f5fa!important;
        margin: 5px!important;
    }

    @media only screen and (max-width: 768px) {
        [dir = ltr] .login-form-right[data-v-d56061d1] .el-tabs,
        [dir = rtl] .login-form-right[data-v-d56061d1] .el-tabs {
            transform: none;
            transform: initial
        }
    }

    .login-form-right[data-v-d56061d1] .el-tabs__header {
        margin-bottom: 0;
        border-bottom: 0!important;
        border-bottom: initial!important
    }

    .login-form-right[data-v-d56061d1] .el-tabs__content {
        padding: 20px 5px 16px!important;
        overflow: visible
    }

    @media only screen and (max-width: 768px) {
        .login-form-right[data-v-d56061d1] .el-tabs__content {
            padding: 32px 0!important
        }
    }

    .login-form-right[data-v-d56061d1] .el-tabs__nav {
        width: 100%;
        display: inline-table
    }

    @media only screen and (max-width: 768px) {
        .login-form-right[data-v-d56061d1] .el-tabs__nav {
            z-index: 0
        }
    }

    .login-form-right[data-v-d56061d1] .el-tabs__nav-wrap:after {
        height: 0px
    }

    @media only screen and (max-width: 768px) {
        .login-form-right[data-v-d56061d1] .el-tabs__nav-scroll {
            padding: 4px
        }
    }

    .login-form-right[data-v-d56061d1] .el-tabs__active-bar {
        width: 50%!important;
        border-radius: 10px!important;
        background-color: #fff!important;
        z-index: 0;
        color: #fff !important;
        height: 45px !important;
    }

    .login-form-right[data-v-d56061d1] .el-tabs__item {
        box-sizing: border-box;
        display: table-cell;
        width: 50%;
        vertical-align: middle;
        text-align: center;
        line-height: 1.1em!important;
        padding: 0!important;
        white-space: normal;
        color: #000!important;
        font-weight: 400!important;
        font-size:14px!important;
    }

    .ht-input .el-input__inner:focus {
        border-color: #000!important
    }

    .ht-input.el-input .el-input__inner {
        height: 44px !important;
        padding: 16px 12px;
        font-weight: 500
    }

    .ht-input.el-input .el-input__inner,
    .ht-input.el-textarea .el-textarea__inner {
        caret-color: #000 !important;
        background: transparent !important;
        color: #000 !important;
        border: 2px solid #f1f5fa !important;
        border-radius: 10px !important;
    }

    .ht-input.el-input .el-input__inner::placeholder,
    .ht-input.el-textarea .el-textarea__inner::placeholder {
        color: #000!important;
        font-weight: 400!important;
        font-size:13px!important;
    }

    .ht-input .el-input__inner:focus {
        border-color: #10ed19 !important;
    }

    a {
        text-decoration: none!important;
    }

    .ht-button.el-button--primary,
    .ht-button.el-button--default,
    .ht-button.el-button--plain {
        color: #fff !important;
        background-color: #000!important;
    }

    .ht-button.el-button--primary:hover,
    .ht-button.el-button--default:hover,
    .ht-button.el-button--plain:hover,
    .ht-button.el-button--primary:focus,
    .ht-button.el-button--default:focus,
    .ht-button.el-button--plain:focus {
        color: #fff!important;
        background: #111!important;
    }

    .ht-button.el-button--secondary {
        color: #000!important;
        background-color: #f0f6f9!important;
        border: 1px solid #f0f6f9!important
    }

    .ht-button.el-button--secondary:hover {
        color: #000!important;
        background-color: #f5f8fc!important;
        border: 1px solid #f5f8fc!important
    }

    .ht-button.el-button.with-icon:hover {
        text-decoration: none!important;
    }


    @media only screen and (max-width: 768px) {
        .login-form-right[data-v-d56061d1] .el-tabs__item {
            height: 32px!important;
        }
    }

    .login-form-right[data-v-d56061d1] .el-tabs__item:focus.is-active.is-focus:not(:active) {
        box-shadow: none;
        border-radius: 5px!important;
    }

    .login-form-right[data-v-d56061d1] .el-tabs .el-tabs__item:not(.is-active):hover {
        color: #000!important;
        font-weight: 400
    }

    .login-form-right[data-v-d56061d1] .el-tabs .el-tabs__item.is-active {
        color: #000!important;
        font-weight: 500 !important;
        font-size: 14px!important;
        background: #f0f6f9!important;
        border-radius: 4px !important;
    }

    .login-form-right[data-v-d56061d1] .el-input-group__prepend {
        background-color: transparent;
        background-color: initial;
        padding: 0;
        width: 100px
    }

    .login-form-right[data-v-d56061d1] .el-input-group__prepend .el-input__inner {
        border-top-left-radius: 10px!important;
        border-bottom-left-radius: 10px!important;
        border-top-right-radius: 0;
        border-bottom-right-radius: 0;
        padding-left: 35px
    }

    .login-form-right[data-v-d56061d1] .el-input-group__prepend .el-select,
    .login-form-right[data-v-d56061d1] .el-input-group__prepend .el-input-group__prepend .el-button {
        margin: 0
    }



    .login-container[data-v-d56061d1] {
        height: 100%
    }

    @media only screen and (min-width: 992px) {
        .login-container[data-v-d56061d1] {
            width: 50%
        }
    }

    .login-container .login-form-right[data-v-d56061d1] {
        box-sizing: border-box;
        position: relative;
        display: flex;
        justify-content: center;
        overflow-y: auto;
        width: 100%;
        height: 80%;
        box-shadow: none;
    }

    @media only screen and (max-width: 768px) {
        .login-container .login-form-right[data-v-d56061d1] {
            width: auto;
            min-width: auto;
            flex: 1;
            box-shadow: none
        }
    }

    .login-container .login-form-right .slide-verify-container[data-v-d56061d1] {
        display: flex;
        justify-content: center
    }

    .login-container .login-form-right .login-card[data-v-d56061d1] {
        padding: 0 32px;
        width: 320px!important;
    }

    @media only screen and (max-width: 768px) {
        .login-container .login-form-right .login-card[data-v-d56061d1] {
            width: 100%;
            height: 100%;
            min-width: auto;
            position: relative;
            margin: 0 auto
        }
    }

    .login-container .login-form-right .login-card .el-button[data-v-d56061d1] {
        padding: 0
    }

    .login-container .login-form-right .login-button[data-v-d56061d1] {
        background-color: #000!important;
        border-color: #000!important;
        height: 40px!important;
        font-weight: 600;
        color: #fff!important;
        font-size: 15px!important;
        transition: all .3s;
        position: relative;
        z-index: 0;
        overflow: hidden;
        border-radius: 8px!important;
        margin: 20px auto 20px auto!important;
        display:block!important;
        line-height: 150%!important;
        width:97%!important;
    }

    .ht-button.el-button--primary:hover,
    .ht-button.el-button--primary:focus,
    .ht-button.el-button--default:hover,
    .ht-button.el-button--default:focus,
    .ht-button.el-button--plain:hover,
    .ht-button.el-button--plain:focus {
        background-color: #d2fc61!important;
        color: #000!important;
    }

    @media only screen and (max-width: 768px) {
        .login-container .login-form-right .login-button[data-v-d56061d1] {
            height: 40px!important
        }
    }

    .login-container .login-form-right .login-button[data-v-d56061d1]:before {
        content: "";
        width: 150px;
        height: 150px;
        background-color: #d2fc61;
        position: absolute;
        top: 0%;
        left: 0%;
        border-radius: 50%;
        transition: all .4s;
        z-index: -1;
        transform: translate(-100%, 100%)
    }

    .login-container .login-form-right .login-button[data-v-d56061d1]:hover:before {
        transform: translate(50%) scale(4)
    }

    .login-container .login-form-right .password-box[data-v-d56061d1] {
        position: relative;
        margin-top: 18px;
    }

    @media only screen and (max-width: 768px) {
        .login-container .login-form-right .password-box[data-v-d56061d1] {
            margin-top: 24px
        }
    }

    .login-container .login-form-right .password-box .email_send[data-v-d56061d1] {
        width: auto;
        width: initial;
        min-width: 100px;
        height: 52px;
        background: #fff;
        border: 0;
        border-radius: 8px;
        color: #d2fc61;
        position: absolute;
        right: 4px;
        top: 14px;
        z-index: 99
    }

    @media only screen and (max-width: 768px) {
        .login-container .login-form-right .password-box .email_send[data-v-d56061d1] {
            top: 4px
        }
    }

    .login-container .login-form-right .form-box .group-left-input[data-v-d56061d1] {
        margin-bottom: 0!important;
        margin-bottom: initial!important;
        border-top-right-radius: 0!important;
        border-bottom-right-radius: 0!important
    }

    .login-container .login-form-right .form-box .group-right-input[data-v-d56061d1] {
        margin-bottom: 0!important;
        margin-bottom: initial!important;
        border-top-left-radius: 0!important;
        border-bottom-left-radius: 0!important
    }

    @media only screen and (max-width: 768px) {
        .login-container .login-form-right .mobile-btn-wrapper[data-v-d56061d1] {
            z-index: 1;
            display: flex;
            flex-direction: column-reverse
        }
    }

    .login-container .login-form-right .default-loading-box[data-v-d56061d1] {
        width: 100px;
        height: 100px;
        margin: 0 auto 75px;
        background: url(/static/img/loading.CDJGNU3G.webp) no-repeat center;
        background-size: cover;
        animation: rotate 2s 1 linear;
        -moz-animation: rotate 2s infinite linear;
        -ms-animation: rotate 2s infinite linear;
        -webkit-animation: rotate 2s infinite linear;
        -o-animation: rotate 2s infinite linear
    }

    .login-container .login-form-right .custom-divider[data-v-d56061d1] {
        white-space: nowrap
    }

    .login-container .login-form-right .open-new-account[data-v-d56061d1] {
        text-align: center!important;
        color: #000!important;
        margin-top: 5px!important;
    }

    @media only screen and (max-width: 768px) {
        .login-container .login-form-right .open-new-account[data-v-d56061d1] {
            margin-top: 0
        }
    }

    .login-container .login-form-right .open-new-account a[data-v-d56061d1] {
        color: #000!important;
        text-decoration: none!important;
    }

    .login-container .login-form-right .telegram-login-button[data-v-d56061d1] {
        border-radius: 62px;
        background-color: rgba(29, 71, 82, .05)!important;
        color: #000!important;
        font-size: 16px;
        font-style: normal;
        font-weight: 500;
        line-height: normal;
        border: none;
        height: 60px
    }

    @media only screen and (max-width: 768px) {
        .login-container .login-form-right .telegram-login-button[data-v-d56061d1] {
            height: 40px
        }
    }

    .login-container .login-form-right .telegram-login-button img[data-v-d56061d1] {
        width: 20px
    }

    .login-container .login-form-right .forgot-password[data-v-d56061d1] {
        margin-top: 10px!important;
        text-decoration: none!important;
        color: #000!important;
        margin-bottom: 10px!important;
    }

    [dir = ltr] .login-container .login-form-right .forgot-password[data-v-d56061d1] {
        text-align: right
    }

    [dir = rtl] .login-container .login-form-right .forgot-password[data-v-d56061d1] {
        text-align: left
    }

    .login-container .login-form-right .forgot-password a[data-v-d56061d1] {
        color: #000 !important;
        font-size: 12px!important;
    }

    @media only screen and (max-width: 768px) {
        .login-container .login-form-right .forgot-password[data-v-d56061d1] {
            text-align: right!important;
            margin-top: 24px!important
        }
    }



    .verification-wrapper {
        display: flex;
        justify-content: center;
        margin-bottom: 10px;
        overflow: hidden
    }

    .verification-wrapper div.slide-verify-slider,
    .verification-wrapper div.slide-verify-slider:hover {
        border: none
    }

    .verification-wrapper div.slide-verify-slider-mask {
        height: 40px
    }

    .verification-wrapper div.slide-verify-slider-mask-item {
        background: #e25827;
        height: 40px
    }

    .verification-wrapper .slide-verify-slider-mask-item-icon {
        background-position: 0 -13px
    }

    .verification-wrapper span.slide-verify-slider-text {
        font-size: 12px;
        font-weight: 700;
        padding-left: 35px
    }

    .verify-message {
        display: flex;
        justify-content: center;
        font-weight: 400!important;
        font-size: 16px;
        color: #c62400;
        margin-bottom: 15px
    }

    .open-new-account span {
        text-decoration: none!important;
        color: #000!important;
    }
}

div#placeholder{display:none!important;}

.ht-form-item.is-error .el-form-item__error {
  padding-top: 5px!important;
  color: #cc0000 !important;
  font-weight: 400!important;
  font-size: 9px !important;
  padding-left: 5px !important;
}

.form-header__title {
  font-size: 20px !important;
  font-weight: 600!important;
  color: #000 !important;
  text-align: center;
  margin-top:-32px !important;
  margin-bottom: 32px !important;
  -webkit-text-stroke: 1px !important;
  letter-spacing: -.01em !important;
}

.login-left .title .text[data-v-a101fb8e] {
  font-size: 36px !important;
  font-weight: 400 !important;
  word-break: break-word;
  width: 420px !important;
  height: calc(100% - 43px);
  line-height: 1.3 !important;
  margin: -5px 0 0 30px;
  display: flex;
  align-items: center;
  letter-spacing: 0 !important;
  text-transform: uppercase !important;
  -webkit-text-stroke: 1.5px !important;
}

.login-container .login-form-right .login-button[data-v-d56061d1]::before{background:#000!important;color:#fff!important;}
.custom-input-item{margin:0 5px!important;}
p.open-new-account {
  font-size: 12px !important;
}

div#placeholder{display:none!important;}

.info-wrapper .dealing .item .label[data-v-c1edc09c], .info-wrapper .margin .item .label[data-v-c1edc09c], .info-wrapper .trading-time .item .label[data-v-c1edc09c], .info-wrapper .swap .item .label[data-v-c1edc09c]{color:#000!important;}

.order-panel__footer .order-panel__margin-label[data-v-d59e1a0f]{color:#000!important;}

.assets-content .title[data-v-f175d84d]{color:#000!important;}

.cell, .el-table thead{color:#000!important;}

.tv-ticker-item-tape, .tv-ticker-item-tape__last, .tv-ticker-item-tape__change-wrapper--down, a.tv-ticker-item-tape.tv-ticker-item-tape--transparent.quote-ticker-inited{font-family:sans-serif!important;}




.header-content.svelte-mhpk3v.svelte-mhpk3v {
  background: #000 !important;
  border: 1px solid #000 !important;
  letter-spacing:.02em!important;
}

button.close.svelte-mhpk3v {
  background: #cc0000 !important;
  color: #fff !important;
  font-weight: 900 !important;
  -webkit-text-stroke: 1px !important;
}

.icon-button.svelte-1bpu9o5.svelte-1bpu9o5, body, button, html, input, option, select, textarea {
  color: #000 !important;
}

.content.svelte-mhpk3v.svelte-mhpk3v {
  box-shadow: none !important;
}

.tab.svelte-1qopce8.svelte-1qopce8.active {
  background:#f1f9ff!important;
  border-left: 0px !important;
  color: #000!important;
  font-size: 12px !important;
  height: 35px !important;
}

.tab.svelte-1qopce8.svelte-1qopce8:last-child {
  border-left: 0px !important;
}

.desktop .label.svelte-1p0jxjr.svelte-1p0jxjr:hover, input.svelte-1p0jxjr:checked+.label.svelte-1p0jxjr {
  color: #0020d1 !important;
  background: #f1f9ff !important;
}

.label.svelte-1p0jxjr.svelte-1p0jxjr {
  border-bottom: 0px !important;
}

.desktop .button.svelte-1wrky82:hover, .button.active.svelte-1wrky82 {
  background: #000 !important;
  color: #fff !important;
  box-shadow: none !important;
  opacity: 1 !important;
}

.button.red.svelte-1wrky82 {
  color: #cc0000 !important;
}

.button.svelte-1wrky82 {
  height: 32px !important;
  border-radius: 6px !important;
  font-size: 12px !important;
}

.title.svelte-14zisab.svelte-14zisab {
  color: #000 !important;
}

.desktop .login-nav.svelte-1qopce8.svelte-1qopce8 {
  border-right: 1px solid #f0f6f9 !important;
}

.login-content.svelte-1qopce8 {
  border: 1px solid #f0f6f9 !important;
}

.tabs.svelte-1qopce8.svelte-1qopce8 {
  border-bottom: 0px solid #f1f5fa !important;
    border-top: 0px solid #f1f5fa !important;
}

.field-slim.svelte-14zisab {
  font-size: 12px !important;
}

.content.svelte-1c39qse {
  font-size: 12px !important;
}

.save-password.svelte-12cee4v {
  margin-right: 10px !important;
  font-size: 13px !important;
}

span.svelte-88hw29.svelte-88hw29:after {
  background: #000 !important;
}

.selected.svelte-1p0jxjr.svelte-1p0jxjr:after {
  background: #0020d1 !important;
}

.status.on.svelte-12cee4v {
  background: #fff;
  color: #000;
  border: 1px solid #000 !important;
  border-radius: 4px !important;
  font-size: 12px !important;
  height: auto !important;
  line-height: 1.5 !important;
}

button.otp.svelte-12cee4v {
  font-size: 12px !important;
}

button.tab.svelte-1qopce8 {
  height: 35px !important;
  font-size: 12px !important;
}

.content.svelte-1qopce8 {
  padding: 15px 24px !important;
}

.account-name.svelte-1qopce8 {
  font-size: 13px !important;
}

.account-info.svelte-1qopce8 {
  font-size: 10px !important;
}

span.middle.svelte-88hw29 {
  font-size: 12px !important;
}

.active.svelte-cq5xlu .label.svelte-cq5xlu, .desktop .svelte-cq5xlu:not(.disabled) .label.svelte-cq5xlu:hover, input.svelte-cq5xlu:checked+.label.svelte-cq5xlu{background:#bae83e!important;color:#000!important;padding:5px!important;font-size:12px!important;}

.copyright.svelte-1qopce8.svelte-1qopce8{font-size:10px !important;color:#000!important;letter-spacing:.02em!important;}
.copyright.svelte-1qopce8 a.svelte-1qopce8{color:#111!important;letter-spacing:.02em!important;}
.secondary.svelte-dl5boa.svelte-dl5boa{color:#111!important;font-size:10px!important;padding-left:0px!important;letter-spacing:.03em!important;}
.recovery.svelte-dl5boa.svelte-dl5boa{margin-left:-5px!important;}
span.svelte-88hw29.svelte-88hw29{font-size:11px!important;color:#000!important;}
.label.svelte-cq5xlu.svelte-cq5xlu{border-bottom:0px!important;}
.field.svelte-dl5boa.svelte-dl5boa{font-size:12px!important;letter-spacing:.02em!important;margin-left:0px!important;}
input.svelte-mtorg2.svelte-mtorg2{border:1px solid #f1f5f8!important;border-radius:6px!important;font-size:12px!important;}
input.svelte-mtorg2.svelte-mtorg2::placeholder{font-size:11px!important;}

.open_live_account_form .form_content{max-width:440px!important;}
.open_live_account_form .form_content h2{color:#000!important;}
.top_liveAccount_form ul li input, .top_demoAccount_form ul li input{background-color:#fff !important;border:1px solid #f0f6f9!important;color:#000!important;border-radius:10px!important;}
.desktop .login-nav.svelte-1qopce8.svelte-1qopce8{border:1px solid #f0f6f9!important;}
.form-body li.hasInner .gfield_label, .form-body li.hasFouns .gfield_label{font-size:11px !important;color:#000 !important;}
.top_liveAccount_form .form-body .country_code{box-shadow:0 0 20px -3px #e7ebef !important;background:#fff!important;border-radius:8px!important;}
input::placeholder{color:#222!important;}
.top_liveAccount_form .form-body .country_code .results_option{font-size:12px!important;color:#000!important;}
.top_liveAccount_form .form-body li label, .form_bottom_box>label, .top_demoAccount_form .form-body li .gfield_label{color:#222!important;}
.top_liveAccount_form .form-body li .email_code_box button{margin-left:15px!important;max-width:140px!important;border:1px solid #000!important;background:#000!important;border-radius:8px!important;color:#fff!important;height:40px!important;font-size:15px!important;}
.form_text ul li span{font-size:12px!important;color:#000!important;line-height:1.2!important;letter-spacing:.02em!important;}
.top_liveAccount_form .form_footer button, .open_demo_account_form .form_footer button{background:#000!important;color:#fff!important;font-weight:500!important;border-radius:8px!important;font-size:17px!important;letter-spacing:.02em!important;height:auto!important;}
button#sub-next{color:#fff!important;}
button#button{color:#fff!important;}
.form_text ul li input{margin-top:-8px!important;}
.form_text ul li:nth-of-type(1) span{color:#000!important;font-size:13px!important;}
.form_footer div a{color:#000!important;letter-spacing:.02em!important;font-weight:500!important;}
p.open-new-account{display:none!important;}
.open_demo_account_form .from_content .title_box h3{color:#000!important;}
.from_content .container-box .bottomText{padding:5px 70px!important;font-family:"Helvetica-Neue"!important;letter-spacing:.02em!important;color:#000!important;font-size:11px!important;line-height:1.5!important;margin:15px 0!important;text-align:center!important;}
.open_demo_account_form .from_content .title_box p{font-size:11px!important;color:#333!important;}
a.active{display:none!important;}
a#crmLogin{display:none!important;}

.css-qoztnm{color:#2781ff!important;}
.css-1y4b2am{color:#fff!important;}
.css-1f09dnf{color:#2781ff!important;}
.css-lge8ek{color:#fff!important;}
.css-2p6itl-ContentContainer{max-width:360px!important;border-radius:24px!important;padding:40px!important;background:#000!important;border:1px solid #000!important;}
.css-42czj6{max-width:360px!important;}

.contract_table .inner .account_title ul li{color:#000 !important;}
.contract_table .inner .account_title ul .active{background:#000!important;color:#fff!important;}
.contract_table .inner .account_title ul{background:#fff!important;justify-content:flex-start!important;}
.contract_table .inner .account_title ul li{font-size:18px!important;padding:12px 0!important;width:18%!important;}
.contract_table .inner .account_title ul li:nth-of-type(1){border-radius:4px 0px 0px 4px!important;}
.contract_table .inner .account_title ul li:hover{background:#d2fc61!important;color:#000!important;}
.contract_table .inner .account_data .markets_title .active{color:#000!important;border:3px solid #000!important;background:transparent!important;-webkit-text-stroke:1px!important}
.contract_table .inner .account_data .markets_title ul li{border-radius:35px!important;font-size:15px!important;color:#000!important;padding:13px 0!important;border:3px solid transparent!important;letter-spacing:0.5px!important;}
.contract_table .inner .account_data .data_table table tr:nth-child(even){background:#f5f8fc!important;color:#000!important;}
.contract_table .inner .account_data .data_table table tr:nth-child(odd){background:#fff!important;color:#000!important;}
.contract_table .inner .account_data .data_table table tr th{font-size:14px!important;text-transform:capitalize!important;-webkit-text-stroke:0.7px!important;letter-spacing:.02em!important;}
.account_title{padding-top:20px!important;}


.inner-home-news {
  border-radius: 20px !important;
}

button.toSalesPower {
  color: #000 !important;
  line-height: normal !important;
  border: 1px solid #e4ebf0 !important;
  border-radius: 4px !important;
}

p {
  color: #000 !important;
}

select#campaignLanguage {
  border-radius: 6px !important;
  color: #000 !important;
  border: 1px solid #e4ebf0 !important;
}

label {
  color: #000 !important;
}

.panel-heading {
  background: #f5f8fc !important;
  border-bottom: 0 !important;
}

ol.breadcrumb.nav.nav-pills {
  background: #f5f8fc !important;
}

.navbar-default .navbar-nav>li>a, .header-profile {
  color: #fff !important;
}

.header-profile h4 {
  color: #fff !important;
}

a.header-profile label {
  color: #fff !important;
}

button.toSalesPower {
  border-radius: 8px !important;
}

.panel-default>.panel-heading {
  color: #000 !important;
}

.inner-home-news li {
  color: #000 !important;
  border-radius: 0 !important;
  font-size: 16px !important;
}

.dropdown-menu>li>a:hover, .dropdown-menu>li>a:focus, .dropdown-menu>li>a:active {
  background: #000 !important;
  color: #fff !important;
}

html, body {
  background: #fff !important;
}



.panel-body {
  background: #fff !important;
  padding:40px 30px !important;
}

.panel {
  margin-bottom: 20px !important;
  background-color: #ffffff !important;
  border: 0px solid transparent !important;
  border-radius: 20px !important;
  box-shadow: 0 0 12px -3px #e5e7eb!important;
}

.form-control{.form-control {
  display: block;
  width: 100%;
  height: auto;
  padding: 10px 12px;
  font-size: 14px;
  line-height: normal;
  color: #000 !important;
  background-color: #ffffff !important;
  background-image: none;
  border: 0px solid #cccccc;
  border-radius: 6px !important;
  box-shadow: 0 0 20px -5px #e5e7eb!important;
  transition: border-color ease-in-out .15s,box-shadow ease-in-out .15s
}

label {
  display: inline-block;
  max-width: 100%;
  margin-bottom: 10px !important;
  font-weight: 400 !important;
}

.btn-primary {
  color: #ffffff!important;
  background-color: #18417a;
  border-color: #18417a!important;
  border-radius: 8px !important;
  font-size: 16px !important;
  margin-top: 30px !important;
   margin-bottom: 10px !important;
}

button#btnLogin{color:#fff!important;}

.mat-card:not([class*=mat-elevation-z]){box-shadow:rgba(15,20,25,0.1) 0 0 18px 0;border:0px solid #e6ecf0!important;border-radius:20px!important;padding:40px!important;}

.f0UV3d{font-family:"Google Sans",Roboto,Arial,sans-serif!important;}
a.f0UV3d span{font:300 15px/20px "Google Sans",Roboto,Arial,sans-serif!important;color:#fff!important;}


.page-window .w {
  background:#fff!important;
  border:1px solid #000!important;
  box-shadow:none!important;
}

.page-window .b {
  background: #fff!important;
  border: 1px solid #000!important;
}

.page-window.compact .b{background:#fff!important;border:0!important;}

button {
  border:1px solid #000!important;
  border-radius:4px!important;
  background:#fff!important;
  color:#000!important;
}

button.animate, button.animate:disabled:active{background:transparent!important;border-color:transparent!important;}

body.gray {background:#fff!important;}
.page-block.bar{background:#fff!important;}
.page-block.bar {background: #fff !important;border: 0px solid #f5f5f5 !important;}
.toolbox-table tr.total td{background:#fff!important;}


.page-tabs.lower {
  border-top: 1px solid #000 !important;
}

.page-tabs.toolbox{background:#fff!important;}
.charts-status-bar .v{border-left:1px solid #f5f5f5!important;background:#fff!important;}
.page-block.frame{border-left:0px!important;border-top:0px!important;border-right:0px!important;}
.page-window.compact .h{background:#000!important;color:#fff!important;}
.page-menu .children {
  display: none;
  position: absolute;
  border: 1px solid #f5f5f5 !important;
  background: #fff !important;
  padding: 3px 0px;
  box-shadow: 0 5px 10px rgba(0,0,0,.15)!important;
}

.page-menu .children .item.checked.iconed .i {
  box-shadow: none !important;
  border: 1px solid #000 !important;
  background: #fff !important;
}

.page-bar-button:hover, .page-bar-button.pressed{background:#f5f8fc!important;border:1px solid #f5f8fc!important;}
.page-bar-button.pressed:hover, .page-bar-button.checked{background:#f5f8fc!important;border:1px solid #f5f8fc!important;}
a.page-bar-button.iconed.checked{background:#f5f8fc!important;border:1px solid #f5f8fc!important;}

.page-tabs.lower a{border-top:0px solid #000!important;}
.page-tabs.lower a.selected{border:1px solid #000!important;}
.page-table table td{border-bottom:1px solid #f5f5f5 !important;border-left:1px solid #f5f5f5 !important}

.page-table table th{background:#fff!important;border-top:1px solid #f5f5f5 !important;border-bottom:1px solid #f5f5f5 !important;border-left:1px solid #f5f5f5 !important}
.page-table table td{border-bottom:1px solid #f5f8fc!important;border-left:1px solid #f5f8fc!important}

.page-table.odd tr:nth-child(odd) td{background: #f5f8fc!important;}
button.up, button.down{border:1px solid transparent!important;}

.market-quotes-widget__field--header-text{color:#000!important;}
.market-quotes-widget__row--header{border-bottom:1px solid #f5f5f5!important;}
.market-quotes-widget{background:#fff!important;--divider-color:#f5f5f5!important;}

.page_banner_contnet {display:none!important;}








::-webkit-scrollbar{width:8px!important;height:14px!important;}
::-webkit-scrollbar-thumb{background-color:#000!important;border-radius:6px!important;}`;

  document.head.appendChild(style);
});