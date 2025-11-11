const ready = () => {
  document.querySelectorAll('[data-logout]').forEach(link => {
    link.addEventListener('click', () => {
      localStorage.removeItem('cc-authenticated');
    });
  });

  document.querySelectorAll('[data-toggle-group]').forEach(group => {
    group.addEventListener('click', event => {
      const btn = event.target.closest('[data-toggle]');
      if (!btn) return;
      const value = btn.dataset.toggle;
      group.querySelectorAll('[data-toggle]').forEach(el => el.classList.remove('active'));
      btn.classList.add('active');
      const targetId = btn.dataset.target;
      if (targetId) {
        document.querySelectorAll(`[data-panel="${group.dataset.toggleGroup}"]`).forEach(panel => {
          panel.hidden = panel.id !== targetId;
        });
      }
    });
  });

  document.querySelectorAll('[data-list-filter]').forEach(input => {
    const targetSelector = input.dataset.listFilter;
    const container = document.querySelector(targetSelector);
    if (!container) return;
    const items = Array.from(container.children);
    input.addEventListener('input', () => {
      const query = input.value.trim().toLowerCase();
      items.forEach(item => {
        item.hidden = !item.textContent.toLowerCase().includes(query);
      });
    });
  });

  const drawer = document.querySelector('[data-mobile-drawer]');
  const scrim = document.querySelector('[data-mobile-scrim]');
  const openButtons = document.querySelectorAll('[data-mobile-menu-toggle]');
  const closeButtons = document.querySelectorAll('[data-mobile-drawer-close]');

  if (drawer && scrim && openButtons.length) {
    const setDrawerState = isOpen => {
      drawer.classList.toggle('is-open', isOpen);
      scrim.classList.toggle('is-open', isOpen);
      drawer.setAttribute('aria-hidden', String(!isOpen));
      scrim.setAttribute('aria-hidden', String(!isOpen));
      document.body.classList.toggle('no-scroll', isOpen);
    };

    openButtons.forEach(btn => btn.addEventListener('click', () => setDrawerState(true)));
    [...closeButtons, scrim].forEach(el => {
      if (!el) return;
      el.addEventListener('click', () => setDrawerState(false));
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        setDrawerState(false);
      }
    });
  }

  const mobileToolbar = document.querySelector('[data-mobile-toolbar]');
  if (mobileToolbar) {
    const applyToolbarState = () => {
      const isSolid = window.scrollY > 4;
      mobileToolbar.classList.toggle('is-solid', isSolid);
    };
    applyToolbarState();
    window.addEventListener('scroll', applyToolbarState, { passive: true });
  }

  const mobileTabsShell = document.querySelector('[data-mobile-tabs-shell]');
  const mobileTabs = document.querySelector('[data-mobile-tabs]');
  if (mobileTabsShell && mobileTabs) {
    const syncTabsTransform = () => {
      mobileTabsShell.style.setProperty('--tabs-offset', `-${mobileTabs.scrollLeft}px`);
    };
    syncTabsTransform();
    mobileTabs.addEventListener('scroll', syncTabsTransform, { passive: true });
  }

  if (window.Chart) {
    const donutCenterText = {
      id: 'donutCenterText',
      afterDraw(chart, args, opts) {
        if (!opts || !opts.value) return;
        const { ctx } = chart;
        const meta = chart.getDatasetMeta(0);
        if (!meta || !meta.data || !meta.data[0]) return;
        const { x, y } = meta.data[0];
        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = opts.titleColor || '#7a7a7a';
        ctx.font = `600 ${opts.titleSize || 14}px "Montserrat", sans-serif`;
        ctx.fillText(opts.title || '', x, y - (opts.spacing || 12));
        ctx.fillStyle = opts.valueColor || '#1f1f1f';
        ctx.font = `800 ${opts.valueSize || 28}px "Montserrat", sans-serif`;
        ctx.fillText(opts.value, x, y + (opts.valueOffset || 4));
        ctx.restore();
      }
    };

    Chart.register(donutCenterText);

    const communityLabels = ['ASSEMBLE', 'INCREDIBLE', 'BEYOND', 'STRIVE', 'IGNITE', 'WAPIN', 'INSPIRE'];
    const communityData = [5, 11, 16, 6, 20, 18, 14];
    const baseLineOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#1f1f1f',
          titleColor: '#ffffff',
          bodyColor: '#ffffff',
          displayColors: false
        }
      },
      scales: {
        x: {
          grid: { color: '#f0f0f0' },
          ticks: {
            color: '#c40000',
            font: { size: 12, weight: '600' }
          }
        },
        y: {
          beginAtZero: true,
          suggestedMax: 22,
          grid: { color: '#f0f0f0' },
          ticks: { color: '#7a7a7a', stepSize: 5 }
        }
      }
    };

    const initCommunityChart = canvas => {
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const visualHeight = canvas.clientHeight || canvas.offsetHeight || canvas.parentElement?.clientHeight || 220;
      const gradient = ctx.createLinearGradient(0, visualHeight, 0, 0);
      gradient.addColorStop(0, 'rgba(196, 0, 0, 0.08)');
      gradient.addColorStop(1, 'rgba(196, 0, 0, 0.25)');

      return new Chart(ctx, {
        type: 'line',
        data: {
          labels: communityLabels,
          datasets: [
            {
              data: communityData,
              borderColor: '#c40000',
              borderWidth: 4,
              tension: 0.45,
              pointRadius: 5,
              pointBackgroundColor: '#c40000',
              pointBorderColor: '#ffffff',
              pointBorderWidth: 2,
              fill: { target: 'origin', above: gradient }
            }
          ]
        },
        options: baseLineOptions
      });
    };

    const initDonutChart = canvas => {
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      return new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: ['PEC Apprentice', 'PEC Member'],
          datasets: [
            {
              data: [25, 75],
              backgroundColor: ['#33486c', '#c40000'],
              borderWidth: 0,
              hoverOffset: 8
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '60%',
          plugins: {
            legend: {
              display: true,
              position: 'top',
              align: 'end',
              labels: {
                usePointStyle: true,
                pointStyle: 'rectRounded',
                boxWidth: 12,
                padding: 14,
                color: '#3b3b3b',
                font: {
                  family: '"Montserrat", sans-serif',
                  size: 12,
                  weight: '600'
                }
              }
            },
            tooltip: {
              backgroundColor: '#1f1f1f',
              titleColor: '#ffffff',
              bodyColor: '#ffffff',
              displayColors: true
            },
            donutCenterText: {
              title: 'Total',
              value: '85',
              titleColor: '#7a7a7a',
              valueColor: '#1f1f1f'
            }
          }
        }
      });
    };

    initCommunityChart(document.getElementById('communityLineChart'));
    initCommunityChart(document.getElementById('mobileCommunityChart'));
    initDonutChart(document.getElementById('desktopPecDonutChart'));
    initDonutChart(document.getElementById('mobilePecDonutChart'));
  }
};

document.addEventListener('DOMContentLoaded', ready);
