(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=Backbone.Model.extend({defaults:{title:``,description:``,link:null,hasCounter:!1,counter:0},sync:function(){let e=Backbone.sync.apply(this,arguments);return this._xhr=e,e.always(()=>{this._xhr=null}),e},abort:function(){this._xhr&&(this._xhr.abort(),this._xhr=null,this.trigger(`abort`))}}),t=Backbone.Collection.extend({model:e,sync:function(){let e=Backbone.sync.apply(this,arguments);return this._xhr=e,e.always(()=>{this._xhr=null}),e},abort:function(){this._xhr&&(this._xhr.abort(),this._xhr=null,this.trigger(`abort`))}}),n=Backbone.View.extend({id:`home`,tagName:`div`,events:{"click a.button-counter":`onCounterClick`},onCounterClick(e){e.stopPropagation(),e.preventDefault();let t=$(e.target).closest(`.card`).attr(`data-model-id`),n=this.collection.get(t);n.set(`counter`,n.get(`counter`)+1)},initialize(){this.collection=new t,this.listenTo(this.collection,`update reset change`,this.render)},template:Handlebars.compile(`
<div class="container mt-4">
  <div class="row">
    {{#each usecases}}
      <div class="col-md-4 mb-3">
        <div class="card h-100 shadow-sm" data-model-id="{{id}}">
          <div class="card-body usecase-card">
            <h5 class="card-title">{{title}}</h5>
            <p class="card-text">{{description}}</p>
            {{#if link}}
              <a href="{{link}}" class="btn btn-primary learn-more" target="_blank">Learn More</a>
            {{/if}}
            {{#if hasCounter}}
              <a href="#" class="btn btn-success button-counter">count is {{counter}}</a>
            {{/if}}
          </div>
        </div>
      </div>
    {{/each}}
  </div>
</div>
`),render(){let e=this.template({usecases:this.collection.toJSON()});return this.$el.html(e),this}}),r=`
<div class="container mt-4">
  <h2>About</h2>
  <p>This portfolio is built using <a href="https://github.com/lfortin/vite-backbone#readme" target="_blank">vite-backbone</a>, a Vite + Backbone starter template using Bootstrap, Handlebars, and more.</p>
  <p> <a href="https://github.com/lfortin/vite-backbone#readme" target="_blank">vite-backbone</a> is released under the MIT-0 License.</p>
</div>
`,i=Backbone.View.extend({id:`about`,tagName:`div`,render(){return this.$el.html(r),this}}),a=Backbone.Model.extend({defaults:{name:``,description:``,icon:null},sync:function(){let e=Backbone.sync.apply(this,arguments);return this._xhr=e,e.always(()=>{this._xhr=null}),e},abort:function(){this._xhr&&(this._xhr.abort(),this._xhr=null,this.trigger(`abort`))}}),o=Backbone.Collection.extend({model:a,sync:function(){let e=Backbone.sync.apply(this,arguments);return this._xhr=e,e.always(()=>{this._xhr=null}),e},abort:function(){this._xhr&&(this._xhr.abort(),this._xhr=null,this.trigger(`abort`))}}),s=Backbone.View.extend({id:`skills`,tagName:`div`,initialize(){this.collection=new o,this.listenTo(this.collection,`update reset change`,this.render)},template:Handlebars.compile(`
<div class="container mt-4">
  <div class="row">
    <div class="col-12">
      <h2>Skills</h2>
      <p class="lead">Technical and professional skills.</p>
    </div>
    {{#each skills}}
      <div class="col-md-4 mb-3">
        <div class="card h-100 shadow-sm">
          <div class="card-body">
            {{#if icon}}
              <div class="mb-2">
                <i class="{{icon}} fs-2" aria-hidden="true" title="{{name}}"></i>
              </div>
            {{/if}}
            <h5 class="card-title">{{name}}</h5>
            <p class="card-text">{{description}}</p>
            {{#if level}}
              <span class="badge bg-secondary">{{level}}</span>
            {{/if}}
          </div>
        </div>
      </div>
    {{/each}}
  </div>
</div>
`),render(){let e=this.template({skills:this.collection.toJSON()});return this.$el.html(e),this}}),c=`
  <div class="container mt-4">
    <h2 class="text-danger"><i class="bi bi-exclamation-triangle"></i> 404 Not Found</h2>
    <p>The page you requested could not be found.</p>
  </div>
`,l=Backbone.View.extend({id:`not-found`,tagName:`div`,render(){return this.$el.html(c),this}}),u=Backbone.Model.extend({idAttribute:`slug`,defaults:{slug:``,title:``,date:``,excerpt:``,content:``,tags:[]}}),d=Backbone.Collection.extend({model:u}),f=5,p=Backbone.View.extend({id:`blog`,tagName:`div`,events:{"click .pagination .page-link":`onPageClick`},initialize(){this.collection=new d,this.currentPage=1,this.listenTo(this.collection,`update reset`,this.render)},setPage(e){let t=this._getTotalPages(),n=Math.min(Math.max(e,1),t||1);this.currentPage=n,this.render()},_getTotalPages(){if(!this.collection)return 1;let e=this.collection.length;return e>0?Math.ceil(e/f):1},onPageClick(e){e.preventDefault();let t=$(e.currentTarget).data(`page`),n=this._getTotalPages(),r=this.currentPage;if(t===`prev`)r=this.currentPage-1;else if(t===`next`)r=this.currentPage+1;else{let e=parseInt(t,10);Number.isNaN(e)||(r=e)}r<1||r>n||(this.currentPage=r,this.render(),Backbone.history.navigate(`blog/page/${r}`,{trigger:!1,replace:!1}))},template:Handlebars.compile(`
<div class="container mt-4 blog-list">
  <div class="row">
    <div class="col-lg-8">
      <h2 class="mb-4">Blog</h2>

      {{#if posts.length}}
        {{#each posts}}
          <article class="card mb-3 shadow-sm">
            <div class="card-body">
              <h5 class="card-title mb-1">
                <a href="#blog/{{slug}}" class="blog-post-link text-decoration-none">
                  {{title}}
                </a>
              </h5>
              <p class="text-muted small mb-2">{{date}}</p>
              <p class="card-text mb-0">{{excerpt}}</p>
            </div>
          </article>
        {{/each}}
      {{else}}
        <p>No blog posts available yet.</p>
      {{/if}}

      {{#if hasPagination}}
        <nav aria-label="Blog pagination">
          <ul class="pagination justify-content-center mt-4">
            <li class="page-item {{#if isFirstPage}}disabled{{/if}}">
              <a class="page-link" href="#" data-page="prev" aria-label="Previous">
                <span aria-hidden="true">&laquo;</span>
              </a>
            </li>

            {{#each pages}}
              <li class="page-item {{#if isCurrent}}active{{/if}}">
                <a class="page-link" href="#" data-page="{{number}}">{{number}}</a>
              </li>
            {{/each}}

            <li class="page-item {{#if isLastPage}}disabled{{/if}}">
              <a class="page-link" href="#" data-page="next" aria-label="Next">
                <span aria-hidden="true">&raquo;</span>
              </a>
            </li>
          </ul>
        </nav>
      {{/if}}
    </div>
  </div>
</div>
`),render(){let e=this._getTotalPages(),t=this.currentPage||1,n=(t-1)*f,r=n+f,i=(this.collection?this.collection.slice(n,r):[]).map(e=>e.toJSON()),a=[];for(let n=1;n<=e;n+=1)a.push({number:n,isCurrent:n===t});let o=this.template({posts:i,hasPagination:e>1,pages:a,isFirstPage:t===1,isLastPage:t===e});return this.$el.html(o),this}}),m=Backbone.View.extend({id:`blog-post`,tagName:`div`,initialize(){this.collection=new d,this.currentPost=null},showBySlug(e){if(!this.collection)return!1;let t=this.collection.get(e);return t?(this.currentPost=t,this.render(),!0):(this.currentPost=null,this.render(),!1)},template:Handlebars.compile(`
<div class="container mt-4 blog-post">
  <div class="row">
    <div class="col-lg-8">
      {{#if post}}
        <article>
          <h1 class="mb-1">{{post.title}}</h1>
          <p class="text-muted small mb-3">{{post.date}}</p>

          <div class="blog-content">
            {{{post.content}}}
          </div>

          {{#if post.tags.length}}
            <p class="mt-3">
              <strong>Tags:</strong>
              {{#each post.tags}}
                <span class="badge bg-secondary me-1">{{this}}</span>
              {{/each}}
            </p>
          {{/if}}

          <p class="mt-4">
            <a href="#blog" class="btn btn-outline-primary">
              &laquo; Back to blog
            </a>
          </p>
        </article>
      {{else}}
        <p>That blog post could not be found.</p>
        <p>
          <a href="#blog" class="btn btn-outline-primary">
            &laquo; Back to blog
          </a>
        </p>
      {{/if}}
    </div>
  </div>
</div>
`),render(){let e=this.template({post:this.currentPost?this.currentPost.toJSON():null});return this.$el.html(e),this}}),h=[{id:`3e3a3ea6-e2db-4834-a6e5-814b08d9f4c6`,title:`soddy`,description:`A Spec-Driven Development (SDD) micro-framework packaged as an agent skill for spec-driven, test-first software engineering.`,link:`/soddy`},{id:`69f3d7c4-73a2-447b-9bd3-cec715297a85`,title:`consts-rs`,description:`Command-line tools that print mathematical constants to a requested number of significant digits, written in Rust.`,link:`https://github.com/lfortin/consts-rs#readme`},{id:`b0b1a769-f549-4cce-a411-609005f939ed`,title:`Agent Skills`,description:`My own agent skills collection.`,link:`https://github.com/lfortin/skills#readme`},{id:`cc895078-2ab0-45e8-b346-2a4d025647c0`,title:`os-monitor`,description:`A very simple monitor for Node.js that allows you to observe some OS parameters, such as free memory available, load average or free disk space.`,link:`/os-monitor`},{id:`eae3cb6c-d6fb-4007-8afd-7d2e32c5b759`,title:`cgi-core`,description:`A lightweight, zero-dependency middleware for hosting CGI scripts with HTTP/1.1 support.`,link:`/cgi-core`},{id:`5916615a-0fca-4854-bfc4-c1ffdbea9337`,title:`react-floorlamp`,description:`Straightforward state management for React.`,link:`https://www.npmjs.com/package/react-floorlamp`},{id:`177aa50c-a466-4c56-987c-c3c794e4fb8d`,title:`vite-backbone`,description:`A starter template for building Backbone.js applications with Vite.`,link:`https://github.com/lfortin/vite-backbone#readme`},{id:`fabe99de-cc77-4d37-9e97-decc3e73fa15`,title:`mock-os`,description:`Testing module for the os built-in module in Node.js.`,link:`https://www.npmjs.com/package/mock-os`},{id:`77ed2189-0949-45cd-9746-3ad82b1df137`,title:`stream-tk`,description:`Experimental toolkit for handling Node.js data streams.`,link:`https://www.npmjs.com/package/stream-tk`},{id:`03b7a643-52db-4daa-a5b0-f276782cfcca`,title:`jquery-drive`,description:`A jQuery plugin to construct the DOM using basic jQuery selectors. (deprecated)`,link:`https://www.npmjs.com/package/jquery-drive`}],g=[{name:`Node.js`,description:`Server-side JavaScript and tooling.`,icon:`bi bi-hexagon-fill`},{name:`TypeScript`,description:`Typed JavaScript and tooling.`,icon:`bi bi-file-earmark`},{name:`Version control ( Git / GitHub )`,description:`Source control and collaboration.`,icon:`bi bi-git`},{name:`Unit testing ( Jest, Vitest )`,description:`Unit and component testing.`,icon:`bi bi-check2-square`},{name:`Databases ( MySQL, PostgreSQL, DynamoDB )`,description:`Relational and NoSQL data modeling.`,icon:`bi bi-database`},{name:`RESTful APIs testing ( Postman )`,description:`API design and testing.`,icon:`bi bi-plug`},{name:`E2E testing ( Cypress, Vitest )`,description:`End-to-end and browser testing.`,icon:`bi bi-browser-chrome`},{name:`Code quality ( ESLint, Oxlint )`,description:`Linting and code standards.`,icon:`bi bi-code-slash`},{name:`AWS ( Lambda, API Gateway, etc. )`,description:`Cloud services and serverless.`,icon:`bi bi-cloud`},{name:`AI-driven tools ( Cursor, etc. )`,description:`AI-assisted development.`,icon:`bi bi-robot`},{name:`Project management tools ( Jira, Confluence )`,description:`Agile and documentation.`,icon:`bi bi-kanban`},{name:`Front-end development ( Backbone.js, React, Vue.js, Angular, etc. )`,description:`SPAs and modern UI frameworks.`,icon:`bi bi-window-stack`},{name:`Build tooling ( Vite )`,description:`Build tooling and dev experience.`,icon:`bi bi-lightning-charge`}],_=[{slug:`2026-12-12-announcing-soddy`,date:`2026-12-12`,title:`Announcing soddy`,excerpt:`An agent skill for spec-driven, test-first development of a whole project or a single component.`,content:`
      <p>
        <a href="https://github.com/lfortin/skills/blob/main/skills/soddy/README.md" target="_blank">soddy</a>
        is a Spec-Driven Development (SDD) micro-framework packaged as an agent skill.
        It locks scope, stack, tooling, and file paths before anything is built, writes a Markdown spec,
        turns every requirement into a failing test, and then implements only what that spec requires.
      </p>
      <p>The workflow has four steps:</p>
      <ol>
        <li><strong>Intake.</strong> One question at a time, until the scope and stack are locked.</li>
        <li><strong>Spec freeze.</strong> A Markdown spec you confirm before any implementation.</li>
        <li><strong>Red.</strong> Failing tests mapped to each acceptance criterion and edge case.</li>
        <li><strong>Green.</strong> The smallest implementation that makes those tests pass.</li>
      </ol>
      <p>
        Install it into the current project with the Skills CLI (Node.js 22.20 or later):
      </p>
      <pre><code>npx skills add lfortin/skills --skill soddy</code></pre>
      <p>
        Released under the MIT License.
        Source and usage notes:
        <a href="https://github.com/lfortin/skills/blob/main/skills/soddy/README.md" target="_blank">lfortin/skills/soddy</a>.
      </p>
    `,tags:[`sdd`,`agent-skills`,`foss`,`open-source`,`2026`]},{slug:`2026-12-01-announcing-consts-rs`,date:`2026-12-01`,title:`Announcing consts-rs`,excerpt:`Command-line tools, written in Rust, that print mathematical constants to a requested number of significant digits.`,content:`
      <p>
        <a href="https://github.com/lfortin/consts-rs#readme" target="_blank">consts-rs</a>
        is a new Rust workspace of command-line tools that print mathematical constants
        to a requested number of significant digits.
      </p>
      <p>The workspace currently ships these binaries:</p>
      <ul>
        <li><code>pi</code> — pi</li>
        <li><code>golden</code> — the golden ratio</li>
        <li><code>sqrt2</code> — square root of 2</li>
        <li><code>sqrt3</code> — square root of 3</li>
        <li><code>cbrt2</code> — cube root of 2</li>
        <li><code>e</code> — Euler's number</li>
      </ul>
      <p>
        Each command takes a digit count, and can resume a longer run from a JSON checkpoint
        with <code>--resumable</code>. The project needs Rust 1.85 or newer and is licensed
        under LGPL-3.0-or-later.
      </p>
      <p>
        Source and usage notes:
        <a href="https://github.com/lfortin/consts-rs#readme" target="_blank">lfortin/consts-rs</a>.
      </p>
    `,tags:[`rust`,`foss`,`open-source`,`2026`]},{slug:`2026-08-22-foss-projects-update`,date:`2026-08-22`,title:`Update: Open-Source Projects`,excerpt:`An update about my open-source projects.`,content:`
      <p>Here are some noteworthy updates about my open-source projects.</p>
      <ul>
        <li>cgi-core(v1.4.x): <a href="https://lfortin.github.io/cgi-core" target="_blank">GitHub pages docs</a></li>
        <li>agent skills collection: <a href="https://github.com/lfortin/skills" target="_blank">GitHub repo</a></li>
      </ul>
    `,tags:[`foss`,`open-source`,`2026`]},{slug:`2026-03-03-first-blog-post`,date:`2026-03-03`,title:`Hello, World! Welcome to My Portfolio`,excerpt:`A quick hello and a look at what to expect from this blog.`,content:`
    <p>
      Welcome to my corner of the web!
      I finally decided to carve out a space to document my projects, share some technical deep-dives, and keep track of what I'm learning.
      Whether you're a recruiter, a fellow developer, or just lost on the internet—I'm glad you're here.
      Stay tuned for more updates soon!
    </p>
  `,tags:[`welcome`,`webdev`,`2026`]}],v=new n,y=new i,b=new s,x=new p,S=new m,C=new l;new(Backbone.Router.extend({routes:{"":`home`,about:`about`,skills:`skills`,blog:`blogIndex`,"blog/page/:page":`blogIndex`,"blog/:slug":`blogPost`,"*path":`notFound`},initialize(){$(`#app`).empty(),$(`#app`).append(v.$el),$(`#app`).append(y.$el),$(`#app`).append(b.$el),$(`#app`).append(x.$el),$(`#app`).append(S.$el),$(`#app`).append(C.$el)},_showView(e){e?.$el&&($(`#app > div`).not(e.el).hide(),e.$el.show())},home(){v.collection.reset(h),this._showView(v)},about(){this._showView(y.render())},skills(){b.collection.reset(g),this._showView(b)},blogIndex(e=1){x.collection.reset(_),x.setPage(e),this._showView(x)},blogPost(e){if(S.collection.reset(_),!S.showBySlug(e)){this.notFound();return}this._showView(S)},notFound(){this._showView(C.render())}})),Backbone.history.start(),$(function(){});