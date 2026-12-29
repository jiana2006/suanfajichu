(function() {
  // ==================== 0. 安全存储工具 ====================
  // 隐私模式 / 存储被写坏时，localStorage 会抛异常；统一兜底，避免中断整条初始化链
  const Store = {
    get(key, fallback) {
      try { const v = localStorage.getItem(key); return v === null ? fallback : v; }
      catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, value); } catch (e) { /* 忽略配额/隐私模式错误 */ }
    },
    getJSON(key, fallback) {
      try {
        const v = localStorage.getItem(key);
        return v === null ? fallback : JSON.parse(v);
      } catch (e) { return fallback; }
    }
  };
  // 站点基址：线上部署在 /suanfajichu/，本地 serve 在 / ——自动适配，避免硬编码失效
  const BASE = (function () {
    const m = window.location.pathname.match(/^(\/[^/]+)\//);
    return m && m[1] !== '/assets' ? m[1] : '';
  })();
  const asset = (p) => BASE + '/assets/' + p;

  // ==================== 0.5 轻量 Markdown 渲染器（笔记预览用，零外部依赖） ====================
  function renderMiniMarkdown(src) {
    const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const inline = (s) => {
      s = esc(s);
      s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
      // 链接只允许安全协议，避免 XSS
      s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|#[^\s)]*|\/[^\s)]*)\)/g,
        (m, t, u) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`);
      s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
      s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
      s = s.replace(/~~([^~]+)~~/g, '<del>$1</del>');
      return s;
    };

    const lines = String(src || '').split(/\r?\n/);
    const out = [];
    let inCode = false, codeBuf = [], listType = null;
    const flushList = () => { if (listType) { out.push('</' + listType + '>'); listType = null; } };

    for (const line of lines) {
      if (/^\s*```/.test(line)) {
        if (inCode) {
          out.push('<pre><code>' + esc(codeBuf.join('\n')) + '</code></pre>');
          codeBuf = []; inCode = false;
        } else { flushList(); inCode = true; }
        continue;
      }
      if (inCode) { codeBuf.push(line); continue; }
      if (!line.trim()) { flushList(); continue; }

      const h = line.match(/^(#{1,6})\s+(.*)$/);
      if (h) { flushList(); out.push(`<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`); continue; }
      if (/^\s*(-{3,}|\*{3,})\s*$/.test(line)) { flushList(); out.push('<hr>'); continue; }
      const q = line.match(/^>\s?(.*)$/);
      if (q) { flushList(); out.push(`<blockquote>${inline(q[1])}</blockquote>`); continue; }

      const ul = line.match(/^\s*[-*+]\s+(.*)$/);
      if (ul) {
        if (listType !== 'ul') { flushList(); out.push('<ul>'); listType = 'ul'; }
        out.push(`<li>${inline(ul[1])}</li>`); continue;
      }
      const ol = line.match(/^\s*\d+\.\s+(.*)$/);
      if (ol) {
        if (listType !== 'ol') { flushList(); out.push('<ol>'); listType = 'ol'; }
        out.push(`<li>${inline(ol[1])}</li>`); continue;
      }
      flushList();
      out.push(`<p>${inline(line)}</p>`);
    }
    flushList();
    if (inCode && codeBuf.length) out.push('<pre><code>' + esc(codeBuf.join('\n')) + '</code></pre>');
    return out.join('\n') || '<p class="note-empty">（空笔记，切换到编辑写点什么吧）</p>';
  }

  // ==================== 1. 滚动动画 ====================
  let scrollObserver = null;
  function initScrollAnimations() {
    if (!('IntersectionObserver' in window)) return;
    if (scrollObserver) scrollObserver.disconnect();
    scrollObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          scrollObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('h2, h3, p, pre, .admonition, .grid.cards > *').forEach(el => {
      el.classList.add('animate-on-scroll');
      scrollObserver.observe(el);
    });
  }

  // ==================== 2. Sakana 不倒翁 ====================
  window.initSakana = function() {
    if (typeof SakanaWidget === 'undefined') return;
    const oldWidget = document.getElementById('sakana-widget');
    if (oldWidget) oldWidget.remove();

    const container = document.createElement('div');
    container.id = 'sakana-widget';
    document.body.appendChild(container);

    new SakanaWidget({
      canSwitchCharacter: true,
      scale: 0.8,
    }).mount('#sakana-widget');
    console.log('✅ Sakana 不倒翁加载成功！');
  };

  // CDN 版由 mkdocs.yml 的 extra_javascript 加载，这里只等它就绪，不再二次注入本地脚本
  function waitForSakana(tries) {
    if (typeof SakanaWidget !== 'undefined') { window.initSakana(); return; }
    if (tries > 0) setTimeout(() => waitForSakana(tries - 1), 200);
  }
  waitForSakana(25);

  // ==================== 3. 智能文章页优化 ====================
  function createBackButton() {
    const wrap = document.createElement('div');
    wrap.className = 'mm-back-wrap';
    wrap.innerHTML = `<a href="${BASE}/" class="back-btn" id="mm-back-btn">← 返回上一页</a>`;
    const backBtn = wrap.querySelector('.back-btn');
    backBtn.addEventListener('click', (e) => {
      e.preventDefault();
      let prev = '';
      try { prev = sessionStorage.getItem('mm_last_path') || ''; } catch (err) {}
      // 优先回到站内上一页；没有站内上一页时退回浏览器历史；都没有就回首页
      if ((prev && prev !== location.pathname) || window.history.length > 1) {
        window.history.back();
      } else {
        window.location.href = BASE + '/';
      }
    });
    return wrap;
  }

  function initArticlePage() {
    if (document.querySelector('.not-found-container')) return;

    const path = window.location.pathname;
    const isHome = path === '/' || path.endsWith('/suanfajichu/') || path.endsWith('/index.html');
    const is404 = path.includes('/404/') || path.includes('/404.html');

    const isSelectionPage =
      path.includes('/basic-algo/') ||
      path.includes('/basic-lang/') ||
      path.includes('/math-skills/') ||
      path.includes('/core-algo/') ||
      path.includes('/route-plan/') ||
      path.includes('/learning-tools/') ||
      is404;

    const isNotArticle = isHome || isSelectionPage;
    const article = document.querySelector('.md-content__inner');
    document.querySelectorAll('.mm-back-wrap').forEach(el => el.remove());

    if (!article || isHome || is404) {
      document.body.classList.remove('article-page');
      return;
    }

    if (isNotArticle) {
      // 选择页：保持居中大标题布局，返回按钮悬浮在左上角
      document.body.classList.remove('article-page');
      const wrap = createBackButton();
      wrap.classList.add('mm-back-wrap--float');
      article.appendChild(wrap);
    } else {
      // 文章页：返回按钮放在正文顶部
      document.body.classList.add('article-page');
      article.insertBefore(createBackButton(), article.firstChild);
    }
  }

  // ==================== 4. 404 页面随机吐槽文案与点击换词 ====================
  function init404RandomTip() {
    const tipElement = document.getElementById('random-tip');
    const avatar = document.querySelector('.not-found-avatar');

    if (tipElement) {
      const tips = [
        '这里空空如也，连大肥鱼都没游过来呢~',
        '哎呀，这条路上没有小行星哦，快回家吧！',
        '大肥鱼在这里找不到东西，急得团团转……',
        '咦？代码写错了吗？还是迷路了呀？',
        '别找了，这里只有空气，快回首页吃鱼吧！',
        '糟糕！大肥鱼把页面吃掉了！( ﹁ ﹁ ) ~',
        '这里是大肥鱼的秘密基地，闲人免进！',
        '再点我，我就把你吃掉！(๑•̀ㅂ•́)و✧'
      ];

      function changeTip() {
        const randomIndex = Math.floor(Math.random() * tips.length);
        tipElement.textContent = tips[randomIndex];
        tipElement.style.transform = 'scale(1.05)';
        setTimeout(() => { tipElement.style.transform = 'scale(1)'; }, 150);
      }

      changeTip();
      console.log('🎯 404页面随机文案已加载！');

      if (avatar) {
        avatar.onclick = null; 
        avatar.style.cursor = 'pointer'; 
        avatar.onclick = function() {
          changeTip();
          avatar.style.transform = 'scale(0.9)';
          setTimeout(() => { avatar.style.transform = 'scale(1)'; }, 150);
        };
      }
    }
  }

  // ==================== 5. 左下角萌宠互动（物理引擎+音效版） ====================
  function initPet() {
    const isHidden = Store.get('petHidden', 'false') === 'true';
    const existingPet = document.getElementById('pet-container');
    if (existingPet) {
      // 召回：把隐藏的容器恢复显示即可，不要 return（否则永远召不回）
      existingPet.style.display = isHidden ? 'none' : '';
      const rb = document.getElementById('pet-recall-btn');
      if (rb) rb.style.display = isHidden ? 'flex' : 'none';
      return;
    }

    // 召回按钮
    if (!document.getElementById('pet-recall-btn')) {
      const recallBtn = document.createElement('div');
      recallBtn.id = 'pet-recall-btn';
      recallBtn.className = 'pet-recall-btn';
      recallBtn.innerHTML = '🐾';
      recallBtn.title = '召唤看板娘';
      recallBtn.onclick = () => {
        Store.set('petHidden', 'false');
        recallBtn.style.display = 'none';
        initPet();
      };
      document.body.appendChild(recallBtn);
    }

    const recallBtn = document.getElementById('pet-recall-btn');
    if (isHidden) {
      recallBtn.style.display = 'flex';
      return;
    } else {
      recallBtn.style.display = 'none';
    }

    const petContainer = document.createElement('div');
    petContainer.id = 'pet-container';
    petContainer.className = 'pet-container';
    petContainer.style.left = '0';
    petContainer.style.top = '0';
    petContainer.style.transition = 'none'; 

    const savedSize = parseInt(Store.get('petSize', '80')) || 80;

    // 物理引擎状态
    let posX = parseInt(Store.get('petLeft', '20')) || 20;
    let posY = parseInt(Store.get('petTop', String(window.innerHeight - savedSize - 20))) || (window.innerHeight - savedSize - 20);
    let velX = 0, velY = 0;
    let isDragging = false, isAnimating = false, rafId = null;
    let startX, startY, lastMouseX, lastMouseY, dragStartTime;
    const friction = 0.96, bounce = 0.75;

    // 音效：原 pop.mp3 文件不存在，改用 Web Audio 合成短促提示音，零外部依赖
    let audioCtx = null;
    function playTone() {
      try {
        audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(660, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.12);
        osc.connect(gain); gain.connect(audioCtx.destination);
        osc.start(); osc.stop(audioCtx.currentTime + 0.12);
      } catch (e) { /* 音频不可用时静默降级 */ }
    }

    const bubble = document.createElement('div');
    bubble.className = 'pet-bubble';
    bubble.id = 'pet-bubble';
    bubble.textContent = '点我点我~';

    const img = document.createElement('img');
    img.className = 'pet-img';
    img.id = 'pet-img';
    img.style.width = savedSize + 'px';
    img.style.height = savedSize + 'px';
    img.src = Store.get('petImgSrc', asset('gif/doro.jpg')) || asset('gif/doro.jpg');

    const controls = document.createElement('div');
    controls.className = 'pet-controls';
    controls.innerHTML = `
      <button id="pet-close" title="隐藏我">×</button>
      <button id="pet-settings" title="编辑台词与大小">✏️</button>
      <button id="pet-change" title="换角色">🎨</button>
    `;

    petContainer.appendChild(bubble);
    petContainer.appendChild(img);
    petContainer.appendChild(controls);
    document.body.appendChild(petContainer);

    const defaultTips = ['喵喵喵~', '今天也要加油学算法哦！', '点我干嘛？(｡･ω･｡)', '大肥鱼在偷懒呢~'];
    let petTips = Store.getJSON('petTips', defaultTips);
    if (!Array.isArray(petTips) || petTips.length === 0) petTips = defaultTips;
    let currentTipIndex = parseInt(Store.get('petTipIndex', '0')) || 0;

    function getNextTip() {
      if (petTips.length === 0) return '点我干嘛？';
      currentTipIndex = currentTipIndex % petTips.length; // 防止旧索引越界导致 undefined
      const tip = petTips[currentTipIndex];
      currentTipIndex = (currentTipIndex + 1) % petTips.length;
      Store.set('petTipIndex', String(currentTipIndex));
      return tip;
    }

    function updatePhysics() {
      if (isDragging) { rafId = null; return; }
      velX *= friction; velY *= friction;
      posX += velX; posY += velY;
      const winW = window.innerWidth, winH = window.innerHeight;

      if (posX < 0) { posX = 0; velX *= -bounce; playSound(); }
      if (posX > winW - savedSize) { posX = winW - savedSize; velX *= -bounce; playSound(); }
      if (posY < 0) { posY = 0; velY *= -bounce; playSound(); }
      if (posY > winH - savedSize) { posY = winH - savedSize; velY *= -bounce; playSound(); }

      petContainer.style.transform = `translate(${posX}px, ${posY}px)`;

      if (Math.abs(velX) > 0.1 || Math.abs(velY) > 0.1) {
        rafId = requestAnimationFrame(updatePhysics);
      } else {
        isAnimating = false;
        rafId = null;
        Store.set('petLeft', String(Math.round(posX)));
        Store.set('petTop', String(Math.round(posY)));
      }
    }

    function playSound() { playTone(); }

    petContainer.addEventListener('mousedown', (e) => {
      if (e.target.closest('.pet-controls')) return;
      isDragging = true; isAnimating = false;
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; } // 拖拽时掐断旧动画链
      dragStartTime = Date.now();
      startX = e.clientX - posX; startY = e.clientY - posY;
      lastMouseX = e.clientX; lastMouseY = e.clientY;
      petContainer.style.cursor = 'grabbing';
      e.preventDefault();
    });

    document.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      posX = e.clientX - startX; posY = e.clientY - startY;
      velX = e.clientX - lastMouseX; velY = e.clientY - lastMouseY;
      lastMouseX = e.clientX; lastMouseY = e.clientY;
      petContainer.style.transform = `translate(${posX}px, ${posY}px)`;
    });

    document.addEventListener('mouseup', (e) => {
      if (!isDragging) return;
      isDragging = false;
      petContainer.style.cursor = 'pointer';
      const dragDuration = Date.now() - dragStartTime;
      
      if (dragDuration < 200 && Math.abs(velX) < 5 && Math.abs(velY) < 5) {
        // 算作点击
        bubble.textContent = getNextTip();
        bubble.classList.add('show');
        playSound();
        img.style.transform = 'scale(0.8)';
        setTimeout(() => { img.style.transform = 'scale(1)'; }, 150);
        clearTimeout(window.petBubbleTimer);
        window.petBubbleTimer = setTimeout(() => { bubble.classList.remove('show'); }, 4000);
        velX = 0; velY = 0;
      } else {
        // 算作拖拽抛出
        isAnimating = true;
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(updatePhysics);
      }
    });

    petContainer.style.transform = `translate(${posX}px, ${posY}px)`;

    // 隐藏/召回
    document.getElementById('pet-close').addEventListener('click', (e) => {
      e.stopPropagation();
      petContainer.style.display = 'none';
      Store.set('petHidden', 'true');
      recallBtn.style.display = 'flex';
    });

    // 设置
    document.getElementById('pet-settings').addEventListener('click', (e) => {
      e.stopPropagation();
      openSettingsModal(petTips, savedSize.toString(), (newTips, newSize) => {
        petTips = newTips;
        Store.set('petTips', JSON.stringify(petTips));
        img.style.width = newSize + 'px'; img.style.height = newSize + 'px';
        Store.set('petSize', newSize);
      });
    });

    // 换角色
    document.getElementById('pet-change').addEventListener('click', (e) => {
      e.stopPropagation();
      const presetImages = {
        '1': asset('gif/doro.jpg'),
        '2': asset('gif/valesa.jpg'),
        '3': asset('gif/ciallo.jpg')
      };
      const choice = prompt("输入数字更换角色：\n1. Doro 🐱\n2. 瓦蕾莎 🧝‍♀️\n3. Ciallo 🌸", "1");
      if (choice && presetImages[choice]) {
        img.src = presetImages[choice];
        Store.set('petImgSrc', presetImages[choice]);
      }
    });
  }

  // ==================== 6. 萌宠设置弹窗 ====================
  function openSettingsModal(currentTips, currentSize, onSave) {
    let modal = document.getElementById('pet-settings-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'pet-settings-modal';
      modal.className = 'pet-modal-overlay';
      modal.innerHTML = `
        <div class="pet-modal-content">
          <h3>⚙️ 看板娘设置</h3>
          <div class="pet-size-control">
            <label>大小调整 (px)：<span id="pet-size-value">${currentSize}</span></label>
            <input type="range" id="pet-size-range" min="50" max="200" step="5" value="${currentSize}">
          </div>
          <div class="pet-tips-list" id="pet-tips-list"></div>
          <button id="add-pet-tip">+ 添加泡泡(点完上一个后显示下一个)</button>
          <div class="pet-modal-actions">
            <button id="cancel-pet-settings">取消</button>
            <button id="save-pet-settings">保存</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);

      modal.querySelector('#pet-size-range').addEventListener('input', (e) => {
        modal.querySelector('#pet-size-value').textContent = e.target.value;
      });
      modal.querySelector('#cancel-pet-settings').onclick = () => modal.classList.remove('show');
      modal.onclick = (e) => { if (e.target === modal) modal.classList.remove('show'); };
      modal.querySelector('#add-pet-tip').onclick = () => {
        const list = modal.querySelector('#pet-tips-list');
        const newItem = document.createElement('div');
        newItem.className = 'pet-tip-item';
        newItem.innerHTML = `
          <span class="drag-handle">⣿</span>
          <input type="text" class="tip-input" value="" placeholder="编辑内容...">
          <button class="delete-tip">×</button>
        `;
        list.appendChild(newItem);
        list.scrollTop = list.scrollHeight;
      };
    }

    const listContainer = modal.querySelector('#pet-tips-list');
    listContainer.innerHTML = '';
    
    currentTips.forEach((tip) => {
      const item = document.createElement('div');
      item.className = 'pet-tip-item';
      item.innerHTML = `
        <span class="drag-handle">⣿</span>
        <input type="text" class="tip-input" value="${tip.replace(/"/g, '&quot;')}">
        <button class="delete-tip">×</button>
      `;
      listContainer.appendChild(item);
    });

    listContainer.onclick = (e) => {
      if (e.target.classList.contains('delete-tip')) {
        e.target.closest('.pet-tip-item').remove();
      }
    };

    modal.querySelector('#save-pet-settings').onclick = () => {
      const inputs = listContainer.querySelectorAll('.tip-input');
      const newTips = Array.from(inputs).map(input => input.value.trim()).filter(v => v !== '');
      const finalTips = newTips.length > 0 ? newTips : ['点我干嘛？'];
      onSave(finalTips, modal.querySelector('#pet-size-range').value);
      modal.classList.remove('show');
    };

    modal.classList.add('show');
  }

  // ==================== 7. 滚动导航栏变色 ====================
  function initScrollHeader() {
    const header = document.querySelector('.md-header');
    if (!header) return;
    const checkScroll = () => {
      if (window.scrollY > 20) header.classList.add('header-scrolled');
      else header.classList.remove('header-scrolled');
    };
    window.removeEventListener('scroll', window.myScrollHandler);
    window.myScrollHandler = checkScroll;
    window.addEventListener('scroll', window.myScrollHandler);
    checkScroll();
  }

  // ==================== 8. 自动折叠代码块 ====================
  function initCollapsibleCodeBlocks() {
    document.querySelectorAll('.md-typeset .highlight').forEach((block) => {
      if (block.closest('.code-toggle-wrapper')) return;
      const filename = block.querySelector('span.filename');
      if (!filename) return;
      const titleText = filename.textContent.trim();
      if (!block.querySelector('pre')) return;

      const wrapper = document.createElement('div');
      wrapper.className = 'code-toggle-wrapper';
      wrapper.innerHTML = `
        <div class="code-header">
          <div class="left-bar"></div>
          <div class="status-icon"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg></div>
          <div class="code-title">${titleText}</div>
          <div class="arrow-icon"><svg viewBox="0 0 24 24"><polygon points="8,5 19,12 8,19"></polygon></svg></div>
        </div>
      `;
      const body = document.createElement('div');
      body.className = 'code-body';
      body.appendChild(block.cloneNode(true));
      wrapper.appendChild(body);
      block.parentNode.replaceChild(wrapper, block);
    });
  }

  // ==================== 9. 折叠代码块点击交互 ====================
  document.addEventListener('click', function(e) {
    const header = e.target.closest('.code-header');
    if (header) {
      const wrapper = header.closest('.code-toggle-wrapper');
      if (wrapper) wrapper.classList.toggle('expanded');
    }
  });

  // ==================== 10. 唯美撕信开机动画 ====================
  function initBootAnimation() {
    const path = window.location.pathname;
    const isHome = path === '/' || path.endsWith('/suanfajichu/') || path.endsWith('/index.html');
    if (!isHome || sessionStorage.getItem('bootAnimated')) return;
    if (document.getElementById('envelope-overlay')) return; // 防止 instant 导航重复插入

    const overlay = document.createElement('div');
    overlay.id = 'envelope-overlay';
    overlay.innerHTML = `
      <div id="envelope-wrapper">
        <div class="envelope">
          <div class="envelope-back"></div>
          <div class="letter">
            <img src="${asset('gif/valesa.jpg')}" alt="valesa" class="letter-stamp">
            <div class="letter-text" id="letter-content"></div>
          </div>
          <div class="envelope-flap"></div>
          <div class="envelope-front"></div>
        </div>
        <div class="click-hint" id="click-hint"><img src="${asset('gif/ciallo.jpg')}" alt="点击" class="click-hint-icon"> 点击打开信件</div>
      </div>
    `;
    document.body.appendChild(overlay);

    const wrapper = document.getElementById('envelope-wrapper');
    const hint = document.getElementById('click-hint');
    const letter = document.querySelector('.letter');
    const letterContent = document.getElementById('letter-content');
    let isOpened = false;

    wrapper.addEventListener('click', () => {
      if (isOpened) return;
      isOpened = true;
      hint.style.opacity = '0'; 
      overlay.classList.add('is-open');

      setTimeout(() => {
        letter.style.transform = 'translateY(-40%) scale(1.1)';
        letter.style.zIndex = '10';
        const text = "欢迎进入"; 
        let i = 0;
        const typeWriter = () => {
          if (i < text.length) {
            letterContent.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
          } else {
            wrapper.addEventListener('click', () => {
              overlay.style.opacity = '0';
              setTimeout(() => {
                overlay.remove();
                sessionStorage.setItem('bootAnimated', 'true');
              }, 800);
            });
          }
        };
        typeWriter();
      }, 600);
    });
  }

  // ==================== 11. 读者专属笔记本 ====================
  function initUserNotes() {
    let drawer = document.getElementById('user-note-drawer');
    let trigger = document.getElementById('user-note-trigger');
        // 改成全局唯一的钥匙，所有页面共用
    const pageKey = 'user_global_note'; 

    if (!trigger) {
      trigger = document.createElement('div');
      trigger.id = 'user-note-trigger';
      trigger.innerHTML = '📝';
      trigger.title = '我的专属笔记';
      document.body.appendChild(trigger);

      drawer = document.createElement('div');
      drawer.id = 'user-note-drawer';
      drawer.innerHTML = `
        <div class="note-resize-handle" id="note-resize-handle" title="拖动调整宽度"></div>
        <div class="note-header">
          <h3>📝 Markdown 速记</h3>
          <button id="note-close-btn">×</button>
        </div>
        <div class="note-tabs">
          <button class="note-tab active" data-mode="edit">✏️ 编辑</button>
          <button class="note-tab" data-mode="split">◫ 分栏</button>
          <button class="note-tab" data-mode="preview">👀 预览</button>
        </div>
        <div class="note-body" id="note-body">
          <textarea id="note-textarea" spellcheck="false" placeholder="# 标题&#10;**粗体** *斜体* \`行内代码\`&#10;- 列表项&#10;> 引用&#10;&#10;支持常见 Markdown 语法，输入自动保存到浏览器"></textarea>
          <div id="note-preview" class="md-typeset" style="display:none;"></div>
        </div>
        <div class="note-footer">
          <span id="note-save-status">已自动保存</span>
          <span class="note-hint">Ctrl+S 保存</span>
        </div>
      `;
      document.body.appendChild(drawer);

      // 恢复上次宽度
      const savedW = parseInt(Store.get('noteWidth', ''));
      if (savedW && savedW >= 280 && savedW <= window.innerWidth * 0.9) {
        drawer.style.width = savedW + 'px';
        drawer.style.right = -savedW + 'px';
      }

      trigger.onclick = () => drawer.classList.toggle('open');
      document.getElementById('note-close-btn').onclick = () => drawer.classList.remove('open');

      const textarea = document.getElementById('note-textarea');
      const preview = document.getElementById('note-preview');
      const status = document.getElementById('note-save-status');
      const body = document.getElementById('note-body');
      const tabs = drawer.querySelectorAll('.note-tab');
      let noteMode = Store.get('noteMode', 'edit');

      function applyMode(mode) {
        noteMode = mode;
        tabs.forEach(t => t.classList.toggle('active', t.getAttribute('data-mode') === mode));
        body.setAttribute('data-mode', mode);
        textarea.style.display = mode === 'preview' ? 'none' : 'block';
        preview.style.display = mode === 'edit' ? 'none' : 'block';
        if (mode !== 'edit') preview.innerHTML = renderMiniMarkdown(textarea.value);
        Store.set('noteMode', mode);
      }

      tabs.forEach(tab => {
        tab.onclick = () => applyMode(tab.getAttribute('data-mode'));
      });

      function saveNote() {
        status.textContent = '保存中...';
        clearTimeout(window.noteSaveTimer);
        window.noteSaveTimer = setTimeout(() => {
          Store.set(pageKey, textarea.value);
          status.textContent = '已自动保存 ' + new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
        }, 400);
      }

      textarea.addEventListener('input', () => {
        saveNote();
        // 分栏 / 预览模式下实时渲染（轻量渲染器，开销小）
        if (noteMode !== 'edit') {
          clearTimeout(window.noteRenderTimer);
          window.noteRenderTimer = setTimeout(() => {
            preview.innerHTML = renderMiniMarkdown(textarea.value);
          }, 120);
        }
      });

      // Ctrl+S 手动保存
      textarea.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
          e.preventDefault();
          clearTimeout(window.noteSaveTimer);
          Store.set(pageKey, textarea.value);
          status.textContent = '已手动保存 ' + new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
        }
      });

      // 拖拽左边缘调宽度
      const handle = document.getElementById('note-resize-handle');
      let resizing = false, startX = 0, startW = 0;
      handle.addEventListener('mousedown', (e) => {
        resizing = true;
        startX = e.clientX;
        startW = drawer.getBoundingClientRect().width;
        document.body.style.cursor = 'ew-resize';
        e.preventDefault();
      });
      document.addEventListener('mousemove', (e) => {
        if (!resizing) return;
        const w = Math.max(280, Math.min(window.innerWidth * 0.9, startW + (startX - e.clientX)));
        drawer.style.width = w + 'px';
        if (drawer.classList.contains('open')) drawer.style.right = '0';
        else drawer.style.right = -w + 'px';
      });
      document.addEventListener('mouseup', () => {
        if (!resizing) return;
        resizing = false;
        document.body.style.cursor = '';
        Store.set('noteWidth', String(Math.round(drawer.getBoundingClientRect().width)));
      });

      applyMode(noteMode);
    }

    const textarea = document.getElementById('note-textarea');
    if (textarea) textarea.value = Store.get(pageKey, '');
  }

  // ==================== 12. 完美兼容 MkDocs SPA 机制 ====================
  function initAll() {
    initScrollAnimations();
    initBootAnimation(); 
    initArticlePage();
    init404RandomTip();
    initPet();
    initScrollHeader();
    initCollapsibleCodeBlocks();
    initUserNotes();
    initThemePicker();
    initDayNight();
    // 记录当前页面路径，供下一页的「返回上一页」判断站内来源
    try { sessionStorage.setItem('mm_last_path', location.pathname); } catch (e) {}
  }

  if (typeof document$ !== 'undefined') {
    document$.subscribe(initAll); 
  } else {
    document.addEventListener('DOMContentLoaded', initAll);
  }





  // ==================== 13. 背景颜色选择器 ====================
  function initThemePicker() {
    // 防止重复创建
    if (document.getElementById('theme-picker-btn')) return;
    
    // 找到夜间/白天切换按钮的容器
    const headerOption = document.querySelector('.md-header__option');
    if (!headerOption) return;

    // 创建调色盘按钮
    const pickerBtn = document.createElement('div');
    pickerBtn.id = 'theme-picker-btn';
    pickerBtn.className = 'md-header__button md-icon';
    pickerBtn.title = '更换背景颜色';
    pickerBtn.style.cursor = 'pointer';
    pickerBtn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c1.1 0 2-.9 2-2 0-.33-.08-.65-.22-.94-.14-.29-.22-.61-.22-.94 0-1.1.9-2 2-2h1.82c2.87 0 5.18-2.31 5.18-5.18C22 6.48 17.52 2 12 2zm-5.5 11c-.83 0-1.5-.67-1.5-1.5S5.67 10 6.5 10 8 10.67 8 11.5 7.33 13 6.5 13zm3-4C8.67 9 8 8.33 8 7.5S8.67 6 9.5 6s1.5.67 1.5 1.5S10.33 9 9.5 9zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 6 14.5 6s1.5.67 1.5 1.5S15.33 9 14.5 9zm3 4c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
      </svg>
    `;

    // 创建下拉菜单
    const dropdown = document.createElement('div');
    dropdown.id = 'theme-picker-dropdown';
    dropdown.innerHTML = `
      <div class="theme-option theme-default" data-theme="theme-default"></div>
      <div class="theme-option theme-sunset" data-theme="theme-sunset"></div>
      <div class="theme-option theme-forest" data-theme="theme-forest"></div>
      <div class="theme-option theme-ocean" data-theme="theme-ocean"></div>
      <div class="theme-option theme-cyber" data-theme="theme-cyber"></div>
      <div class="theme-option theme-sakura" data-theme="theme-sakura" title="樱花粉霞"></div>
      <div class="theme-option theme-lavender" data-theme="theme-lavender" title="香芋紫雾"></div>
      <div class="theme-option theme-lemon" data-theme="theme-lemon" title="柠檬晨光"></div>
      <div class="theme-option theme-mist" data-theme="theme-mist" title="雾霭灰蓝"></div>
      <div class="theme-option theme-coral" data-theme="theme-coral" title="珊瑚落日"></div>
    `;

    // 把按钮和下拉菜单插到暗黑模式按钮的左边
    headerOption.insertBefore(dropdown, headerOption.firstChild);
    headerOption.insertBefore(pickerBtn, headerOption.firstChild);

    // 点击按钮切换下拉菜单的显示状态
    pickerBtn.onclick = (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('show');
    };

    // 点击外部关闭下拉菜单
    document.addEventListener('click', (e) => {
      if (!pickerBtn.contains(e.target) && !dropdown.contains(e.target)) {
        dropdown.classList.remove('show');
      }
    });

    // 加载用户之前选的颜色（只移除已知主题类，不误伤其他 class）
    const ALL_THEMES = ['theme-default','theme-sunset','theme-forest','theme-ocean','theme-cyber',
                        'theme-sakura','theme-lavender','theme-lemon','theme-mist','theme-coral'];
    const applyTheme = (name) => {
      document.body.classList.remove.apply(document.body.classList, ALL_THEMES);
      document.body.classList.add(name);
    };
    const savedTheme = Store.get('user-bg-theme', 'theme-default');
    applyTheme(ALL_THEMES.indexOf(savedTheme) !== -1 ? savedTheme : 'theme-default');

    // 绑定选项点击事件
    dropdown.querySelectorAll('.theme-option').forEach(opt => {
      opt.onclick = () => {
        const selectedTheme = opt.getAttribute('data-theme');
        applyTheme(selectedTheme);
        Store.set('user-bg-theme', selectedTheme);
        dropdown.classList.remove('show');
      };
    });
  }

  // ==================== 13.5 一键昼夜切换开关 ====================
  function initDayNight() {
    const headerOption = document.querySelector('.md-header__option');
    if (!headerOption) return;
    if (document.getElementById('mm-daynight')) return;

    // Material 的 palette 是两个 radio input：default(浅) / slate(深)
    const inputs = headerOption.querySelectorAll('input.md-option');
    if (inputs.length < 2) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'mm-daynight';
    btn.className = 'mm-daynight';
    btn.title = '切换昼夜模式';
    btn.setAttribute('role', 'switch');
    btn.setAttribute('aria-label', '切换昼夜模式');
    btn.innerHTML = `
      <span class="mm-daynight__knob">
        <svg class="mm-daynight__sun" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <circle cx="12" cy="12" r="5"/>
          <g stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none">
            <line x1="12" y1="1.5" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22.5"/>
            <line x1="1.5" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="22.5" y2="12"/>
            <line x1="4.6" y1="4.6" x2="6.4" y2="6.4"/><line x1="17.6" y1="17.6" x2="19.4" y2="19.4"/>
            <line x1="4.6" y1="19.4" x2="6.4" y2="17.6"/><line x1="17.6" y1="6.4" x2="19.4" y2="4.6"/>
          </g>
        </svg>
        <svg class="mm-daynight__moon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>
        </svg>
      </span>
    `;

    // 插到调色盘按钮右边（都在 input 之前，不能插到 input 和 label 之间，Material 靠 nextElementSibling 找 label）
    const picker = document.getElementById('theme-picker-btn');
    if (picker && picker.parentNode === headerOption) {
      headerOption.insertBefore(btn, picker.nextSibling);
    } else {
      headerOption.insertBefore(btn, headerOption.firstChild);
    }

    const applyState = () => {
      const dark = document.body.getAttribute('data-md-color-scheme') === 'slate';
      btn.setAttribute('aria-checked', dark ? 'true' : 'false');
    };

    btn.addEventListener('click', () => {
      const dark = document.body.getAttribute('data-md-color-scheme') === 'slate';
      const targetScheme = dark ? 'default' : 'slate';
      const target = Array.from(inputs).find(i => i.getAttribute('data-md-color-scheme') === targetScheme);
      if (!target) return;
      // 交给 Material 自己的 change 监听：更新 body 属性 + 本地存储
      target.checked = true;
      target.dispatchEvent(new Event('change', { bubbles: true }));
      applyState();
    });

    // 系统主题变化或其它地方改了 scheme 时同步 aria
    new MutationObserver(applyState).observe(document.body, {
      attributes: true,
      attributeFilter: ['data-md-color-scheme']
    });
    applyState();
  }

  // ==================== 14. 积木拼合加载动画 ====================
  function initBlockLoader() {
    // 模板里已有静态标记（防闪烁）就直接接管，否则创建
    let loader = document.getElementById('mm-loader');
    if (!loader) {
      const COLORS = ['#0d9488', '#5eead4', '#38bdf8',
                      '#5eead4', '#f472b6', '#5eead4',
                      '#38bdf8', '#5eead4', '#0d9488'];
      const cells = [];
      for (let i = 0; i < 9; i++) {
        const row = Math.floor(i / 3) - 1;
        const col = (i % 3) - 1;
        const dx = col * 96;
        const dy = row * 96;
        const rot = (i % 2 ? 1 : -1) * (35 + (i * 13) % 40);
        cells.push('<span style="--i:' + i + ';--c:' + COLORS[i] + ';--dx:' + dx +
                   'px;--dy:' + dy + 'px;--rot:' + rot + 'deg"></span>');
      }
      loader = document.createElement('div');
      loader.id = 'mm-loader';
      loader.setAttribute('aria-hidden', 'true');
      loader.innerHTML = '<div class="mm-loader__blocks">' + cells.join('') + '</div>' +
                         '<div class="mm-loader__text">加载中</div>';
      document.body.appendChild(loader);
    }

    let hideTimer = null, goneTimer = null, fallbackTimer = null;
    let shownAt = 0, active = false, phase = null;

    function show(quick, kind) {
      clearTimeout(hideTimer);
      clearTimeout(goneTimer);
      clearTimeout(fallbackTimer);
      phase = kind;
      loader.classList.remove('is-hiding', 'is-gone', 'is-active');
      loader.classList.toggle('is-quick', !!quick);
      void loader.offsetWidth; // 强制回流，重播拼合动画
      loader.classList.add('is-active');
      shownAt = performance.now();
      active = true;
      // 兜底：万一 load / document$ 没来，最多 3.2s 也要收起
      fallbackTimer = setTimeout(() => {
        if (active) { loader.classList.add('is-hiding'); active = false; }
      }, 3200);
    }

    function markReady(minMs) {
      if (!active) return;
      const wait = Math.max(0, minMs - (performance.now() - shownAt));
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        if (!active) return;
        clearTimeout(fallbackTimer);
        loader.classList.add('is-hiding');
        active = false;
        goneTimer = setTimeout(() => loader.classList.add('is-gone'), 480);
      }, wait);
    }

    // 首次加载：DOM 就绪后至少显示 1000ms，让 9 块积木拼完
    // （不等 window.load —— CDN 字体/脚本慢时 load 会拖很久，动画拼完就干等着）
    show(false, 'init');
    const onInitReady = () => { if (phase === 'init') markReady(1000); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', onInitReady, { once: true });
    else onInitReady();

    // 站内跳转（navigation.instant）：点击立刻显示，内容就绪后再收起
    // 不能延迟显示：prefetch 下 140ms 时页面早切完了，document$ 不会再来，只能等 3.2s 兜底 → 卡住
    document.addEventListener('click', (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest && e.target.closest('a[href]');
      if (!a) return;
      if ((a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      let url;
      try { url = new URL(a.getAttribute('href'), location.href); } catch (_) { return; }
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname && url.search === location.search) return;
      show(true, 'nav');
    }, true);

    // 新页面内容替换完成后收起
    if (typeof document$ !== 'undefined' && document$.subscribe) {
      document$.subscribe(() => {
        if (active && phase === 'nav') markReady(700);
      });
    }
  }

  if (document.body) initBlockLoader();
  else document.addEventListener('DOMContentLoaded', initBlockLoader);


})(); // 🌟 正确的闭包