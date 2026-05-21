$(document).ready(function(){
//get URLParams
const queryString = window.location.search;
const urlParams = new URLSearchParams(queryString);
const kode_do = urlParams.get('kode_do');
console.log(kode_do);
$('#btn-tracking').click(function(){
    var kode_do1 = $("#get-tracking").val();
    var item_tracking = dataTracking[kode_do1];
    $(".do-nama").html(item_tracking.nama);
    $(".do-no").html(item_tracking.nomorDO);
    $(".do-total").html(item_tracking.total);
    $(".do-ekspedisi").html(item_tracking.ekspedisi);
    $(".do-tgl").html(item_tracking.tanggalKirim);
    $(".do-paket").html(item_tracking.paket);
    $(".do-status").html(item_tracking.status);
    var item_list="";
    item_tracking.perjalanan.forEach(function(value){
         item_list+=`<div class="timeline-item">
                        <div class="timeline-dot"></div>
                        <div class="timeline-content">                    
                            <div class="timeline-info">
                                <div class="timeline-status">`+value.keterangan+`</div>
                            </div>
                            <div class="timeline-time">`+value.waktu+`</div>
                        </div>
                        </div>`;
    });
    $(".timeline").html(item_list);
    $('.tracking-container').show();
});
// jika ada kode kiriman dari dashboard
if(kode_do != null){
    $("#get-tracking").val(kode_do);
    $('#btn-tracking').trigger("click");  
}else{
   $('.tracking-container').hide();
}





});