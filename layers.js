var wms_layers = [];

var lyr_CitraKawasanStasiunCilacap_0 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Citra Kawasan Stasiun Cilacap<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/CitraKawasanStasiunCilacap_0.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [12134109.365631, -864203.494224, 12135360.278164, -863439.076812]
        })
    });
var format_AreaFasilitasTransportasi_1 = new ol.format.GeoJSON();
var features_AreaFasilitasTransportasi_1 = format_AreaFasilitasTransportasi_1.readFeatures(json_AreaFasilitasTransportasi_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AreaFasilitasTransportasi_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AreaFasilitasTransportasi_1.addFeatures(features_AreaFasilitasTransportasi_1);
var lyr_AreaFasilitasTransportasi_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AreaFasilitasTransportasi_1, 
                style: style_AreaFasilitasTransportasi_1,
                popuplayertitle: 'Area Fasilitas Transportasi',
                interactive: true,
    title: 'Area Fasilitas Transportasi<br />\
    <img src="styles/legend/AreaFasilitasTransportasi_1_0.png" /> Fasilitas Kesehatan<br />\
    <img src="styles/legend/AreaFasilitasTransportasi_1_1.png" /> Fasilitas Perdagangan<br />\
    <img src="styles/legend/AreaFasilitasTransportasi_1_2.png" /> Fasilitas Perkeretaapian<br />\
    <img src="styles/legend/AreaFasilitasTransportasi_1_3.png" /> Fasilitas Transportasi Kereta Api<br />\
    <img src="styles/legend/AreaFasilitasTransportasi_1_4.png" /> Fasilitas Logistik Perkeretaapian<br />\
    <img src="styles/legend/AreaFasilitasTransportasi_1_5.png" /> Fasilitas Olahraga<br />\
    <img src="styles/legend/AreaFasilitasTransportasi_1_6.png" /> Fasilitas Pelayanan Publik<br />\
    <img src="styles/legend/AreaFasilitasTransportasi_1_7.png" /> Fasilitas Peribadatan<br />\
    <img src="styles/legend/AreaFasilitasTransportasi_1_8.png" /> <br />' });
var format_JaringanTransportasi_2 = new ol.format.GeoJSON();
var features_JaringanTransportasi_2 = format_JaringanTransportasi_2.readFeatures(json_JaringanTransportasi_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JaringanTransportasi_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JaringanTransportasi_2.addFeatures(features_JaringanTransportasi_2);
var lyr_JaringanTransportasi_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JaringanTransportasi_2, 
                style: style_JaringanTransportasi_2,
                popuplayertitle: 'Jaringan Transportasi',
                interactive: true,
    title: 'Jaringan Transportasi<br />\
    <img src="styles/legend/JaringanTransportasi_2_0.png" /> Jalan Akses<br />\
    <img src="styles/legend/JaringanTransportasi_2_1.png" /> Jalan Utama<br />\
    <img src="styles/legend/JaringanTransportasi_2_2.png" /> Rel Kereta<br />\
    <img src="styles/legend/JaringanTransportasi_2_3.png" /> Jalan akses<br />\
    <img src="styles/legend/JaringanTransportasi_2_4.png" /> Jalan Utama<br />\
    <img src="styles/legend/JaringanTransportasi_2_5.png" /> <br />' });
var format_SimpulTransportasi_3 = new ol.format.GeoJSON();
var features_SimpulTransportasi_3 = format_SimpulTransportasi_3.readFeatures(json_SimpulTransportasi_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SimpulTransportasi_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SimpulTransportasi_3.addFeatures(features_SimpulTransportasi_3);
var lyr_SimpulTransportasi_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SimpulTransportasi_3, 
                style: style_SimpulTransportasi_3,
                popuplayertitle: 'Simpul Transportasi',
                interactive: true,
    title: 'Simpul Transportasi<br />\
    <img src="styles/legend/SimpulTransportasi_3_0.png" /> Halte<br />\
    <img src="styles/legend/SimpulTransportasi_3_1.png" /> Stasiun<br />\
    <img src="styles/legend/SimpulTransportasi_3_2.png" /> <br />' });

lyr_CitraKawasanStasiunCilacap_0.setVisible(true);lyr_AreaFasilitasTransportasi_1.setVisible(true);lyr_JaringanTransportasi_2.setVisible(true);lyr_SimpulTransportasi_3.setVisible(true);
var layersList = [lyr_CitraKawasanStasiunCilacap_0,lyr_AreaFasilitasTransportasi_1,lyr_JaringanTransportasi_2,lyr_SimpulTransportasi_3];
lyr_AreaFasilitasTransportasi_1.set('fieldAliases', {'fid': 'fid', 'nama_area': 'nama_area', 'jenis_fasilitas': 'jenis_fasilitas', 'keterangan': 'keterangan', 'sumber': 'sumber', 'luas_m2': 'luas_m2', });
lyr_JaringanTransportasi_2.set('fieldAliases', {'fid': 'fid', 'nama_ruas': 'nama_ruas', 'jenis_jaringan': 'jenis_jaringan', 'keterangan': 'keterangan', 'sumber': 'sumber', 'panjang_m': 'panjang_m', });
lyr_SimpulTransportasi_3.set('fieldAliases', {'fid': 'fid', 'nama_objek': 'nama_objek', 'jenis_simpul': 'jenis_simpul', 'keterangan': 'keterangan', 'sumber': 'sumber', });
lyr_AreaFasilitasTransportasi_1.set('fieldImages', {'fid': 'TextEdit', 'nama_area': 'TextEdit', 'jenis_fasilitas': 'TextEdit', 'keterangan': 'TextEdit', 'sumber': 'TextEdit', 'luas_m2': 'TextEdit', });
lyr_JaringanTransportasi_2.set('fieldImages', {'fid': 'TextEdit', 'nama_ruas': 'TextEdit', 'jenis_jaringan': 'TextEdit', 'keterangan': 'TextEdit', 'sumber': 'TextEdit', 'panjang_m': 'TextEdit', });
lyr_SimpulTransportasi_3.set('fieldImages', {'fid': 'TextEdit', 'nama_objek': 'TextEdit', 'jenis_simpul': 'TextEdit', 'keterangan': 'TextEdit', 'sumber': 'TextEdit', });
lyr_AreaFasilitasTransportasi_1.set('fieldLabels', {'fid': 'hidden field', 'nama_area': 'header label - always visible', 'jenis_fasilitas': 'inline label - always visible', 'keterangan': 'inline label - visible with data', 'sumber': 'inline label - visible with data', 'luas_m2': 'inline label - always visible', });
lyr_JaringanTransportasi_2.set('fieldLabels', {'fid': 'hidden field', 'nama_ruas': 'header label - always visible', 'jenis_jaringan': 'inline label - always visible', 'keterangan': 'inline label - visible with data', 'sumber': 'inline label - visible with data', 'panjang_m': 'inline label - always visible', });
lyr_SimpulTransportasi_3.set('fieldLabels', {'fid': 'hidden field', 'nama_objek': 'header label - always visible', 'jenis_simpul': 'inline label - always visible', 'keterangan': 'inline label - visible with data', 'sumber': 'inline label - visible with data', });
lyr_SimpulTransportasi_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});