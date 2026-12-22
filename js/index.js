// window.addEventListener('load', function() {
//     const preloader = document.querySelector('.preloader');

//     setTimeout(() => {
//         preloader.classList.add('hidden');
//     }, 500);
// });

document.getElementById('basket-button').addEventListener('click', function() {
    document.querySelector('.basket-container').classList.toggle('active');
    document.querySelector('.base-actions').classList.toggle('active');
});

document.querySelectorAll('.favorite-accordion-head').forEach(function(head) {
    head.addEventListener('click', function() {
        this.closest('.favorite-accordion').classList.toggle('active');
    });
});
document.querySelector('#bg-toggle').addEventListener('click', function() {
   document.body.classList.toggle("clear")
});

const menuButtons = document.querySelectorAll('[data-menu]');
const header = document.querySelector('#header-title h2');
const headerSpan = document.querySelector('#header-title span');
const headerParent = header?.closest('.header-inner-left');

function syncHeaderSubtitle(container) {
  if (!headerSpan) return;

  const active = container
    ? [...container.querySelectorAll('[data-subtitle]')]
        .find(el => el.querySelector('input[type="radio"]:checked'))
    : null;

  if (active && active.dataset.subtitle) {
    headerSpan.textContent = active.dataset.subtitle;
    headerSpan.style.display = 'flex';
  } else {
    headerSpan.textContent = '';
    headerSpan.style.display = 'none';
  }
}

if (menuButtons.length > 0) {
  menuButtons.forEach(button => {
    button.addEventListener('click', function () {
      const targetId = this.getAttribute('data-menu');
      const targetMenu = document.getElementById(targetId);

      if (!targetMenu || !header || !headerParent) return;

      document.querySelectorAll('.menu-block').forEach(menu => {
        if (menu !== targetMenu) menu.classList.remove('active');
      });
      menuButtons.forEach(btn => {
        if (btn !== button) btn.classList.remove('active');
      });
      document.querySelectorAll('.bottom-container').forEach( el => {
        el.classList.remove("active")
      })
      const willOpen = !targetMenu.classList.contains('active');

      if (willOpen) {
        header.textContent = targetMenu.getAttribute('data-title') || '';
        headerParent.classList.add('show');
        if (button.hasAttribute('data-headeredit')) {
          headerParent.classList.add('edit');
        } else {
          headerParent.classList.remove('edit');
        }
        syncHeaderSubtitle(targetMenu);
      } else {
        headerParent.classList.remove('show');
        headerParent.classList.remove('edit');
        if (headerSpan) {
          headerSpan.textContent = '';
          headerSpan.style.display = 'none';
        }
      }

      button.classList.toggle('active');
      targetMenu.classList.toggle('active');
    });
  });
}

document.querySelectorAll('input[type="radio"]').forEach((input) => {
  input.addEventListener('change', () => {
    if (!input.checked) return;

    const item = input.closest('[data-subtitle]');
    if (!item || !headerSpan) return;

    headerSpan.style.display = 'flex';
    headerSpan.textContent = item.dataset.subtitle;
  });
});

document.querySelectorAll('[data-subtitle]').forEach((el) => {
  el.addEventListener('click', () => {
    if (!headerSpan) return;

    requestAnimationFrame(() => {
      const input = el.querySelector('input[type="radio"]');
      if (!input || !input.checked) return;

      headerSpan.style.display = 'flex';
      headerSpan.textContent = el.dataset.subtitle;
    });
  });
});

const backButton = document.querySelector('.header-button-back');

if (backButton) {
  backButton.addEventListener('click', function () {
    document.querySelectorAll('.menu-block.active').forEach(el => {
      el.classList.remove('active');
    });

    document.querySelectorAll('.bottom-container.active').forEach(el => {
      el.classList.remove('active');
    });

    menuButtons.forEach(btn => btn.classList.remove('active'));

    if (headerParent) {
      headerParent.classList.remove('show', 'edit');
    }
    if (headerSpan) {
      headerSpan.textContent = '';
      headerSpan.style.display = 'none';
    }
  });
}


document.querySelectorAll('.accordion-head').forEach(function(btn) {
    btn.addEventListener('click', function() {
        const accordion = this.closest('.accordion');
        const dropdown = accordion.querySelector('.accordion-dropdown');
        
        if (accordion.classList.contains('active')) {
            accordion.classList.remove('active');
            accordion.style.height = '54px';
            accordion.style.maxHeight = '54px';
        } else {
            const contentHeight = dropdown.scrollHeight;
            accordion.classList.add('active');
            accordion.style.height = `calc(58px + ${contentHeight}px)`;
            accordion.style.maxHeight = `calc(58px + ${contentHeight}px)`;
        }
    });
});

// document.querySelectorAll('[data-tooltip]').forEach((trigger) => {
//   const tooltipId = trigger.dataset.tooltip;
//   const tooltip = document.getElementById(tooltipId);

//   if (!tooltip) return;

//   trigger.addEventListener('click', () => {
//     tooltip.classList.toggle('active');
//   });

//   tooltip.querySelectorAll('.tooltip-btn').forEach((btn) => {
//     btn.addEventListener('click', () => {
//       tooltip.classList.remove('active');
//     });
//   });
// });



document.querySelectorAll('.settings-col').forEach((row) => {
  const items = row.querySelectorAll('.settings-btn');

  items.forEach((item) => {
    item.addEventListener('click', () => {
      items.forEach((el) => el.classList.remove('active'));
      
      item.classList.add('active');
    });
  });
});

document.querySelectorAll('.pam-grid').forEach((row) => {
  const items = row.querySelectorAll('.grid-item');

  items.forEach((item) => {
    item.addEventListener('click', () => {
      items.forEach((el) => el.classList.remove('active'));
      
      item.classList.add('active');
    });
  });
});

document.querySelectorAll('.js-material, .js-color').forEach((row) => {
  const items = row.querySelectorAll('.color-row-item');

  items.forEach((item) => {
    item.addEventListener('click', () => {
      items.forEach((el) => el.classList.remove('active'));
      
      item.classList.add('active');
    });
  });
});

document.querySelectorAll('.bottom-switch').forEach((row) => {
  const items = row.querySelectorAll('.switch');
  let isPamEdit = row.querySelector('[data-editoption]')
  items.forEach((item) => {
    item.addEventListener('click', () => {
      items.forEach((el) => el.classList.remove('active'));
      item.classList.add('active');
      
      if (isPamEdit) {
        let ind = item.getAttribute('data-editoption')
        const editTab = document.querySelectorAll('[data-editpam]')
        
        editTab.forEach(tab => { tab.classList.add('hidden') })
        editTab[ind].classList.remove('hidden')
      }
    });
  });
});

document.querySelectorAll('[data-bottom]').forEach((btn) => {
  const targetId = btn.dataset.bottom;
  const targetContainer = document.getElementById(targetId);

  if (targetContainer && targetContainer.classList.contains('bottom-container')) {
    btn.addEventListener('click', () => {
      targetContainer.classList.add('active');
    });
  }
});

document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-pair]');
  if (!btn) return;

  const pairId = btn.dataset.pair;
  const group = document.querySelectorAll(`.base-action-button[data-pair="${pairId}"]`);

  group.forEach(el => {
    el.classList.toggle('hidden');
  });
});


document.querySelectorAll('[data-active]').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('active');
    });
});

document.querySelectorAll('.abs-button-pin').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('active');
    });
});


document.getElementById('price-visible-button').addEventListener('click', function() {
    this.classList.toggle('active');
    document.querySelector('.basket-inner').classList.toggle('js-price-visible');
    document.getElementById('sale-visible-button').classList.toggle('active');
});

document.getElementById('sale-visible-button').addEventListener('click', function() {
    document.querySelector('.basket-inner').classList.toggle('js-sale-visible');
    document.querySelector('.basket-total').classList.toggle('js-sale-visible');
});





document.querySelectorAll('.field-head').forEach(function(item) {
    let currentItem = item.closest('fieldset');
    let contentItem = currentItem.querySelector('.field-content');
    contentItem.style.height = (contentItem.childElementCount*56)-20 + "px"

    item.addEventListener('click', function() {        
        currentItem.classList.toggle('closed')
        if (!currentItem.classList.contains('closed')) {
            contentItem.style.height = contentItem.scrollHeight + "px"
        } else {
            contentItem.style.height = "0px"            
        }
    });
});

document.querySelectorAll('.copy-num-button').forEach(function(item) {
    item.addEventListener('click', function() {
        let currentItem = this.closest('.icon-button-num');
        let text = currentItem.querySelector('.copy-num').innerHTML
        navigator.clipboard.writeText(text);        
    });
});

const sizeGroups = document.querySelectorAll('.settings-size');

sizeGroups.forEach(group => {
  const buttons = group.querySelectorAll('.size-select');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      if (button.classList.contains('disabled')) {
        return;
      }

      buttons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
    });
  });
});


document.querySelectorAll('.js-toggle').forEach(function(btn) {
    btn.addEventListener('click', function() {
        this.classList.toggle('active');
    });
});






const fieldsets = document.querySelectorAll('.form-overflow fieldset');
const filterhead = document.querySelector('.filter-head');
const filtercontent = document.querySelector('.filter-form');
const filterinner = document.querySelector('.menu-scroll');
const acceptfitler = document.querySelector('.accept-filter');
const resetfitler = document.querySelector('.reset-filter');

filterhead.addEventListener('click', function() {
        filterhead.classList.toggle('active');
        filtercontent.classList.toggle('active');
        filterinner.classList.toggle('hidden');
});

for (let i = 0; i < fieldsets.length; i++) {
    const fieldset = fieldsets[i];
    const resetBtn = fieldset.querySelector('.reset-fieldset');
    const inputs = fieldset.querySelectorAll('input[type="checkbox"], input[type="radio"]');
    
    function checkFieldsetState() {
        let hasChecked = false;
        
        for (let j = 0; j < inputs.length; j++) {
            if (inputs[j].checked) {
                hasChecked = true;
                break;
            }
        }
        
        if (hasChecked) {
            resetBtn.classList.add('active');
        } else {
            resetBtn.classList.remove('active');
        }
    }
    
    for (let k = 0; k < inputs.length; k++) {
        inputs[k].addEventListener('change', checkFieldsetState);
    }
    
    resetBtn.addEventListener('click', function(e) {
        e.preventDefault();
        for (let l = 0; l < inputs.length; l++) {
            inputs[l].checked = false;
        }
        checkFieldsetState();
    });

    checkFieldsetState();
}

resetfitler.addEventListener('click', function() {
    filterhead.classList.remove('active');
    filtercontent.classList.remove('active');
});

acceptfitler.addEventListener('click', function() {
    filterhead.classList.remove('active');
    filtercontent.classList.remove('active');
});


document.querySelectorAll('.favorite-accordion-info').forEach(function(item) {
    item.addEventListener('click', function() {
        let currentItem = this.closest('.favorite-accordion-item');
        
        if (currentItem.classList.contains('active')) {
            currentItem.classList.remove('active');
        } else {
            document.querySelectorAll('.favorite-accordion-item.active').forEach(function(activeItem) {
                activeItem.classList.remove('active');
            });
            currentItem.classList.add('active');
        }
    });
});

document.querySelectorAll('.favorite-accordion-price .price-visible-button').forEach(function(btn) {
    btn.addEventListener('click', function() {        
        if (this.closest('.favorite-accordion-price').classList.contains('active')) {
            this.closest('.favorite-accordion-price').classList.remove('js-sale-visible');            
        }

        this.closest('.favorite-accordion-price').classList.toggle('active');
    });
});
document.querySelectorAll('.favorite-accordion-price .sale-visible-button').forEach(function(btn) {
    btn.addEventListener('click', function() {
        this.closest('.favorite-accordion-price').classList.toggle('js-sale-visible');
    });
});

const accordionInputs = document.querySelectorAll('.favorite-accordion-input');
    
accordionInputs.forEach(accordionInput => {
    const inputWrapper = accordionInput.querySelector('.input-wrapper');
    const inputField = accordionInput.querySelector('input');
    const textarea = accordionInput.querySelector('.textarea');
    const charCounter = accordionInput.querySelector('.char-counter');
    
    inputWrapper.addEventListener('click', function() {
        accordionInput.classList.add('active');
        textarea.focus();
    });
    
    textarea.addEventListener('blur', function() {
        accordionInput.classList.remove('active');
        
        if (textarea.value.trim() !== '') {
            inputField.value = textarea.value;
        }
        
        textarea.value = '';
        charCounter.textContent = '0/255';
    });
    
    textarea.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            textarea.blur();
        }
    });
    
    textarea.addEventListener('input', function() {
        const currentLength = textarea.value.length;
        charCounter.textContent = `${currentLength}/255`;
        
        if (currentLength > 240) {
            charCounter.style.color = '#fe3f3fff';
        } else {
            charCounter.style.color = '#3b3b3b';
        }
    });
});

function initSearchDropdown(inputSelector, dropdownSelector) {
  const input = document.querySelector(inputSelector);
  const clear = input.parentElement.querySelector('button');
  const dropdown = document.querySelector(dropdownSelector);
  const items = dropdown.querySelectorAll('li');

  input.addEventListener('focus', function() {
    dropdown.classList.add('active');
    items.forEach(item => {
      item.style.display = 'block';
    });
  });

  document.addEventListener('click', function(e) {
    if (!e.target.closest(inputSelector) && !e.target.closest(dropdownSelector)) {
      dropdown.classList.remove('active');
    }
  });

  input.addEventListener('input', function() {
    const searchText = this.value.toLowerCase();
    let hasMatches = false;

    if (searchText.length > 0) {
      clear.classList.add('active');
    } else {
      clear.classList.remove('active');
    }

    items.forEach(function(item) {
      const itemText = item.textContent.toLowerCase();
      const originalText = item.textContent;
      
      item.innerHTML = originalText;
      
      if (searchText.length > 0) {
        if (itemText.includes(searchText)) {
          const startIndex = itemText.indexOf(searchText);
          const endIndex = startIndex + searchText.length;
          const before = originalText.substring(0, startIndex);
          const match = originalText.substring(startIndex, endIndex);
          const after = originalText.substring(endIndex);
          
          item.innerHTML = `${before}<span>${match}</span>${after}`;
          item.style.display = 'block';
          hasMatches = true;
        } else {
          item.style.display = 'none';
        }
      } else {
        item.style.display = 'block';
      }
    });
  });

  clear.addEventListener('click', function() {
    input.value = '';
    clear.classList.remove('active');
    
    items.forEach(item => {
      item.style.display = 'block';
      item.innerHTML = item.textContent;
    });
  });

  items.forEach(item => {
    item.addEventListener('click', function() {
      const selectedText = this.textContent;
      input.value = selectedText;
      dropdown.classList.remove('active');
      
      items.forEach(item => {
        item.innerHTML = item.textContent;
        item.style.display = 'block';
      });
    });
  });
}

initSearchDropdown('.basket-input', '.basket-select-dropdown');