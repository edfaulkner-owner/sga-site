(function() {

// ARCHIVE
var archiveItems = [
  { name:'Urban Relics', cat:'urban', emoji:'&#127961;', bg:'linear-gradient(135deg,#303030,#181818)' },
  { name:'Forgotten Relics', cat:'forgotten', emoji:'&#128220;', bg:'linear-gradient(135deg,#303030,#181818)' },
  { name:'Documented Collections', cat:'documented', emoji:'&#128218;', bg:'linear-gradient(135deg,#303030,#181818)' },
  { name:'Permanent Collection', cat:'permanent', emoji:'&#128451;', bg:'linear-gradient(135deg,#303030,#181818)' },
  { name:'Graded Specimens', cat:'graded', emoji:'&#127942;', bg:'linear-gradient(135deg,#303030,#181818)' }
];

function renderArchive(filter) {
  var grid = document.getElementById('archive-grid');
  if (!grid) return;

  var items = filter === 'all' ? archiveItems : archiveItems.filter(function(x){ return x.cat === filter; });
  var html = '';

  for (var i = 0; i < items.length; i++) {
    html += '<a class="archive-card" href="collection.html?cat=' + items[i].cat + '" style="text-decoration:none;">' +
      '<div class="archive-thumb">' +
        '<div class="archive-thumb-bg" style="background:' + items[i].bg + '"></div>' +
        '<span style="position:relative;z-index:1">' + items[i].emoji + '</span>' +
      '</div>' +
      '<div class="archive-lbl">' + items[i].name + '</div>' +
    '</a>';
  }

  grid.innerHTML = html;
}
window.renderArchive = renderArchive;

function filterArchive(btn, filter) {
  var tabs = document.querySelectorAll('.filter-tab');
  for (var i = 0; i < tabs.length; i++) { tabs[i].classList.remove('active'); }
  btn.classList.add('active');
  renderArchive(filter);
}
window.filterArchive = filterArchive;

// MACHINE DATA
var machines = [
  { id:'SGA-MCh-PA-001', city:'Tullytown', state:'PA', lat:40.14, lon:-74.82, type:'Sticker', status:'Documented', date:'09/18/2026', notes:'Dual-slot machine, excellent condition' },
  { id:'SGA-MCh-NY-002', city:'New York', state:'NY', lat:40.71, lon:-74.00, type:'Sticker / Trading', status:'Documented', date:'08/03/2026', notes:'Times Square arcade location' },
  { id:'SGA-MCh-IL-003', city:'Chicago', state:'IL', lat:41.88, lon:-87.63, type:'Sticker', status:'Documented', date:'07/22/2026', notes:'Retro 4-slot gumball style' },
  { id:'SGA-MCh-CA-004', city:'Los Angeles', state:'CA', lat:34.05, lon:-118.24, type:'Wild Specimen', status:'Documented', date:'06/11/2026', notes:'Hollywood gift shop find' },
  { id:'SGA-MCh-TX-005', city:'Houston', state:'TX', lat:29.76, lon:-95.37, type:'Sticker', status:'Pending', date:'05/30/2026', notes:'Needs follow-up visit' },
  { id:'SGA-MCh-FL-006', city:'Miami', state:'FL', lat:25.77, lon:-80.19, type:'Trading', status:'Documented', date:'04/14/2026', notes:'Beach boardwalk location' },
  { id:'SGA-MCh-WA-007', city:'Seattle', state:'WA', lat:47.61, lon:-122.33, type:'Sticker', status:'Documented', date:'03/05/2026', notes:'Pike Place Market' },
  { id:'SGA-MCh-CO-008', city:'Denver', state:'CO', lat:39.74, lon:-104.98, type:'Sticker', status:'Documented', date:'02/18/2026', notes:'Mountain themed stickers' },
  { id:'SGA-MCh-TN-009', city:'Nashville', state:'TN', lat:36.17, lon:-86.78, type:'Wild Specimen', status:'Inactive', date:'01/09/2026', notes:'Machine removed, record kept' },
  { id:'SGA-MCh-MA-010', city:'Boston', state:'MA', lat:42.36, lon:-71.06, type:'Trading', status:'Documented', date:'12/01/2025', notes:'Collector shop basement' },
  { id:'SGA-MCh-GA-011', city:'Atlanta', state:'GA', lat:33.75, lon:-84.39, type:'Sticker', status:'Documented', date:'11/14/2025', notes:'Ponce City Market' },
  { id:'SGA-MCh-AZ-012', city:'Phoenix', state:'AZ', lat:33.45, lon:-112.07, type:'Sticker', status:'Pending', date:'10/30/2025', notes:'Mall food court' },
  { id:'SGA-MCh-OR-013', city:'Portland', state:'OR', lat:45.52, lon:-122.68, type:'Wild Specimen', status:'Documented', date:'10/05/2025', notes:'Saturday market find' },
  { id:'SGA-MCh-MN-014', city:'Minneapolis', state:'MN', lat:44.98, lon:-93.27, type:'Sticker', status:'Documented', date:'09/20/2025', notes:'Mall of America, west wing' },
  { id:'SGA-MCh-OH-015', city:'Columbus', state:'OH', lat:39.96, lon:-82.99, type:'Trading', status:'Documented', date:'09/01/2025', notes:'Game shop near OSU' }
];
window.sgaMachines = machines;
function renderMachineList() {
  var bmap = { 'Documented':'bdoc', 'Pending':'bpend', 'Inactive':'binact' };
  var html = '';
  for (var i = 0; i < machines.length; i++) {
    var m = machines[i];
    html += '<div class="mrow" onclick="selectMachine(' + i + ')">' +
      '<span class="mrow-id">' + m.id + '</span>' +
      '<span class="mrow-txt">' + m.city + ', ' + m.state + '</span>' +
      '<span class="mrow-txt">' + m.type + '</span>' +
      '<span class="mrow-txt">' + m.date + '</span>' +
      '<span class="mbadge ' + bmap[m.status] + '">' + m.status + '</span>' +
    '</div>';
  }
  document.getElementById('machine-list').innerHTML = html;
}
window.renderMachineList = renderMachineList;

function selectMachine(idx) {
  selectedMachine = idx;
  var m = machines[idx];
  document.getElementById('mi-full-record').onclick = function() {
  window.location.href =
    'machine-record.html?id=' + encodeURIComponent(m.id);
};
  document.getElementById('panel-prompt').style.display = 'none';
  document.getElementById('mi-id').textContent = m.id;
  document.getElementById('mi-loc').textContent = m.city + ', ' + m.state;
  document.getElementById('mi-type').textContent = m.type;
  var dc = m.status === 'Pending' ? 'sdot pend' : m.status === 'Inactive' ? 'sdot inact' : 'sdot';
  document.getElementById('mi-status').innerHTML = '<span class="' + dc + '"></span>' + m.status;
  document.getElementById('mi-date').textContent = m.date;
  document.getElementById('mi-notes').textContent = m.notes;
  document.getElementById('mi-badge').textContent = m.status;
  document.getElementById('machine-info').classList.add('vis');
  var markers = document.querySelectorAll('.spider-marker');
  for (var i = 0; i < markers.length; i++) {
    markers[i].classList.remove('active-marker');
  }
  var sp = document.getElementById('sp-' + idx);
   if (sp) {
    sp.classList.add('active-marker');
  }

  saveMapState();

}
window.selectMachine = selectMachine;

// MAP
var mapReady = false;
var projection = null;
var selectedMachine = null;

var mapStateKey = 'sga-registry-map-state';

function saveMapState() {

  var svg = document.getElementById('usa-map');
  if (!svg || !mapReady) return;

  var t = d3.zoomTransform(svg);

  try {
    sessionStorage.setItem(
      mapStateKey,
      JSON.stringify({
        x: t.x,
        y: t.y,
        k: t.k,
        selectedId: selectedMachine !== null
          ? machines[selectedMachine].id
          : null
      })
    );
  } catch (err) {
    console.warn('Unable to save map state:', err);
  }

}

function project(lat, lon) {
  var p = projection && projection([lon, lat]);
  return p ? { x: p[0], y: p[1] } : null;
}

function initMap() {
  var svg = document.getElementById('usa-map');
  if (!svg || mapReady) return Promise.resolve();

  mapReady = true;

 return Promise.all([
  d3.json('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json'),
  d3.xml('assets/icons/SGA-spider-animated.svg'),
  d3.json('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_1_states_provinces_lines.geojson')
    .catch(function(err) {
      console.warn('Regional boundaries unavailable:', err);
      return {type:'FeatureCollection', features:[]};
    })
]).then(function(results) {

  var topology = results[0];
  var spiderSource = results[1].documentElement;
  var regionalBoundaries = results[2];
      var countries = topojson.feature(
        topology,
        topology.objects.countries
      );

      projection = d3.geoNaturalEarth1().fitExtent(
        [[10,10],[740,440]],
        {type:'Sphere'}
      );

      var root = d3.select(svg);

      root.html(
        '<defs>' +
        '<radialGradient id="mapbg">' +
        '<stop offset="0%" stop-color="#1c1c1c"/>' +
        '<stop offset="100%" stop-color="#111111"/>' +
        '</radialGradient>' +
        '</defs>'
      );

      root.append('rect')
        .attr('width',750)
        .attr('height',450)
        .attr('fill','url(#mapbg)');

      var land = root.append('g')
        .attr('id','map-content');

      land.selectAll('path')
        .data(countries.features)
        .join('path')
        .attr('d',d3.geoPath(projection))
        .attr('fill','#171717')
        .attr('stroke','rgba(201,162,39,0.32)')
        .attr('stroke-width',1.5)
        .attr('vector-effect','non-scaling-stroke');
// STATE AND PROVINCIAL BOUNDARIES
var regionalLayer = land.append('g')
  .attr('id','regional-boundaries')
  .attr('pointer-events','none')
  .attr('display','none');

regionalLayer.selectAll('path')
  .data(regionalBoundaries.features)
  .join('path')
  .attr('d',d3.geoPath(projection))
  .attr('fill','none')
  .attr('stroke','#C9A227')
  .attr('stroke-width',0.65)
  .attr('stroke-opacity',0.35)
  .attr('vector-effect','non-scaling-stroke');

   var webLayer = root.append('g')
  .attr('id','map-web')
  .attr('pointer-events','none');

var layer = root.append('g')
  .attr('id','map-markers');

      var points = machines.map(function(m,i) {
        var p = project(m.lat,m.lon);
        return p && {
          x:p.x,
          y:p.y,
          idx:i
        };
      }).filter(Boolean);

      var levels = [];

      // DYNAMIC CLUSTERING
      function partition(items, radius) {
        var groups = [];

        items.forEach(function(p) {
          var g = groups.find(function(g) {
            return Math.hypot(
              g.seed.x-p.x,
              g.seed.y-p.y
            ) <= radius;
          });

          if (!g) {
            g = {seed:p,items:[]};
            groups.push(g);
          }

          g.items.push(p);
        });

        return groups.map(function(g) {
          return {
            items:g.items,
            x:d3.mean(g.items,p=>p.x),
            y:d3.mean(g.items,p=>p.y),
            key:g.items.map(p=>p.idx).join('-')
          };
        });
      }

      levels[0] = partition(points,150);

      for (var l=1;l<=16;l++) {
        levels[l] = levels[l-1].flatMap(function(g) {
          return partition(
            g.items,
            150/Math.pow(2,l)
          );
        });
      }

      var currentLevel = -1;
      var zoom;

      // TOOLTIPS
      function showTip(g,node) {
        var tt = document.getElementById('stt');
        var single = g.items.length===1;
        var m = machines[g.items[0].idx];

        document.getElementById('stt-id').textContent =
          single ? m.id : g.items.length+' machine records';

        document.getElementById('stt-loc').textContent =
          single
          ? m.city+', '+m.state+' · '+m.type
          : 'Click to zoom or view records';

        var r = node.getBoundingClientRect();

        var parent = (
          tt.offsetParent || svg.parentElement
        ).getBoundingClientRect();

        tt.style.left =
          (r.left-parent.left+r.width/2)+'px';

        tt.style.top =
          (r.top-parent.top-24)+'px';

        tt.classList.add('vis');
      }

      function hideTip() {
        document.getElementById('stt')
          .classList.remove('vis');
      }

      // RENDER SPIDER MARKERS
function draw(t) {

  land.attr('transform',t);

  regionalLayer.attr(
    'display',
    t.k >= 4 ? null : 'none'
  );

  hideTip();

        var level = Math.min(
          16,
          Math.max(0,Math.floor(Math.log2(t.k)))
        );

        if (level !== currentLevel) {

          currentLevel = level;

          var markers = layer
            .selectAll('g.spider-marker')
            .data(levels[level],g=>g.key)
            .join(function(enter) {

              var outer = enter.append('g')
                .attr('class','spider-marker');

              var inner = outer.append('g')
                .attr('class','spider-marker-inner');

inner.each(function() {

  var spider = document.importNode(spiderSource, true);

  spider.setAttribute('x', '-20');
  spider.setAttribute('y', '-25');
  spider.setAttribute('width', '40');
  spider.setAttribute('height', '50');
  spider.setAttribute('class', 'sga-animated-spider');
  spider.setAttribute('overflow', 'visible');

  spider.querySelectorAll('defs, title').forEach(function(el) {
    el.remove();
  });

  spider.querySelectorAll('g[id]').forEach(function(part) {
    part.setAttribute('class', 'spider-part ' + part.id);
    part.removeAttribute('id');
  });

  spider.querySelectorAll('path').forEach(function(path) {
    path.removeAttribute('class');
    path.setAttribute('fill', '#FFD700');
  });

  this.appendChild(spider);

});

              // CLUSTER COUNTS
              inner.filter(g=>g.items.length>1)
                .append('text')
                .attr('x',0)
                .attr('y',4)
                .attr('text-anchor','middle')
                .attr('dominant-baseline','middle')
                .attr('fill','#111')
                .attr('stroke','#ffd700')
                .attr('stroke-width',0.5)
                .attr('paint-order','stroke')
                .attr('font-family','Arial')
                .attr('font-weight','bold')
                .attr('font-size',g=>g.items.length>=100?8:11)
                .attr('pointer-events','none')
                .text(g=>g.items.length);

              return outer;
            });

          markers
            .attr('id',g=>
              g.items.length===1
              ? 'sp-'+g.items[0].idx
              : 'cluster-'+g.key
            )
            .style('transition','filter 0.3s')

            .on('mouseenter',function(e,g) {
              showTip(g,this);
            })

            .on('mouseleave',hideTip)

            .on('click',function(e,g) {

              e.stopPropagation();
              hideTip();

              if(g.items.length===1) {
                selectMachine(g.items[0].idx);
                return;
              }

              var next = currentLevel+1;

              while(
                next<=16 &&
                levels[next].some(h=>h.key===g.key)
              ) {
                next++;
              }

              if(next>16) {
                document.getElementById('machine-list')
                  .scrollIntoView({
                    behavior:'smooth',
                    block:'center'
                  });
                return;
              }

              root.transition()
                .duration(400)
                .call(
                  zoom.transform,
                  d3.zoomIdentity
                    .translate(375,225)
                    .scale(Math.pow(2,next))
                    .translate(-g.x,-g.y)
                );
            });
        }
// DYNAMIC WEB CONNECTIONS
var visibleGroups = levels[level].map(function(g) {
  return {
    key: g.key,
    x: t.applyX(g.x),
    y: t.applyY(g.y)
  };
}).filter(function(g) {
  return g.x >= 0 && g.x <= 750 &&
         g.y >= 0 && g.y <= 450;
});

var connections = [];
var usedConnections = new Set();

visibleGroups.forEach(function(a) {

  var neighbors = visibleGroups
    .filter(b => b.key !== a.key)
    .map(function(b) {
      return {
        target: b,
        distance: Math.hypot(b.x-a.x, b.y-a.y)
      };
    })
    .sort((a,b) => a.distance-b.distance)
    .slice(0,3);

  neighbors.forEach(function(n) {

    var b = n.target;
    var key = [a.key,b.key].sort().join('|');

    if (!usedConnections.has(key)) {
      usedConnections.add(key);
      connections.push({
        key: key,
        a: a,
        b: b
      });
    }
  });
});

webLayer.selectAll('line')
  .data(connections,d=>d.key)
  .join('line')
  .attr('x1',d=>d.a.x)
  .attr('y1',d=>d.a.y)
  .attr('x2',d=>d.b.x)
  .attr('y2',d=>d.b.y)
  .attr('stroke','#C9A227')
  .attr('stroke-width',1.2)
  .attr('stroke-opacity',0.4)
  .attr('vector-effect','non-scaling-stroke');

        // CONSTANT MARKER SIZE
        layer.selectAll('g.spider-marker')
          .attr('transform',g=>
            'translate('+t.applyX(g.x)+','+
            t.applyY(g.y)+')'
          )
          .classed('active-marker',g=>
            g.items.some(p=>p.idx===selectedMachine)
          );
      }

    
// ZOOM CONTROLS
zoom = d3.zoom()
  .scaleExtent([1,65536])
  .on('zoom', function(e) {
    draw(e.transform);
  })
  .on('end', function() {
    saveMapState();
  });

root.call(zoom)
  .on('wheel.zoom',null)
  .on('dblclick.zoom',null);

document.getElementById('map-zoom-in')
  .onclick = function() {
    root.transition()
      .duration(300)
      .call(zoom.scaleBy,2);
  };

document.getElementById('map-zoom-out')
  .onclick = function() {
    root.transition()
      .duration(300)
      .call(zoom.scaleBy,0.5);
  };

// RESET MAP
document.getElementById('map-reset')
  .onclick = function() {

    selectedMachine = null;

    document.getElementById('machine-info')
      .classList.remove('vis');

    document.getElementById('panel-prompt')
      .style.display = '';

    hideTip();

    root.interrupt();

    root.transition()
      .duration(500)
      .call(zoom.transform, d3.zoomIdentity);

  };

// SAVE BEFORE LEAVING
window.addEventListener('pagehide', saveMapState);

// RESTORE PREVIOUS MAP STATE
var savedState = null;

try {
  savedState = JSON.parse(
    sessionStorage.getItem(mapStateKey)
  );
} catch (err) {
  console.warn('Unable to restore map state:', err);
}

if (
  savedState &&
  Number.isFinite(savedState.x) &&
  Number.isFinite(savedState.y) &&
  Number.isFinite(savedState.k) &&
  savedState.k >= 1 &&
  savedState.k <= 65536
) {

  var restoredIndex = machines.findIndex(function(m) {
    return m.id === savedState.selectedId;
  });

  selectedMachine = restoredIndex >= 0
    ? restoredIndex
    : null;

  root.call(
    zoom.transform,
    d3.zoomIdentity
      .translate(savedState.x, savedState.y)
      .scale(savedState.k)
  );

  if (selectedMachine !== null) {
    selectMachine(selectedMachine);
  }

} else {

  draw(d3.zoomIdentity);

}


    }).catch(function(err) {

      mapReady=false;
      console.error('Map load failed:',err);

      svg.innerHTML =
        '<rect width="750" height="450" fill="#111111"/>' +
        '<text x="375" y="225" text-anchor="middle" fill="#C9A227">' +
        'Unable to load map' +
        '</text>';
    });
}

window.initMap = initMap;

})();