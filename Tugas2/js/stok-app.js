

//inisialisasi variabel awal
data.bar_content = "bar-content";
data.pilUpbjjChanged = false;
data.isModalOpen = false;
data.pilUpbjj = "";
data.pilKategori = "";
data.outStok = false;
data.underStok = false;
data.stok_terpilih = {};
var app = new Vue({
  el : "#app",
  data : data,
  computed:{
    dataHandle(){
        var  ret = this.stok;
        if(this.pilUpbjj){
          ret= ret.filter(item => item.upbjj === this.pilUpbjj);
        }
        if(this.pilKategori){
          ret= ret.filter(item => item.kategori === this.pilKategori);
        }
        if(this.outStok){
          ret= ret.filter(item => item.qty == 0);
        }
        if(this.underStok){
          ret= ret.filter(item => item.qty <= item.safety);
        }
        return ret;
    }    
  },
  methods : {
    modalShow(){
        this.isModalOpen = true;
    },
    tampil_data(item){
      this.stok_terpilih = item;
      this.modalShow();
    },
    modalClose(){
      this.isModalOpen = false;
    },
    simpanStok(){
      Swal.fire({
                title: "Anda Yakin, Simpan  ?",
                showDenyButton: false,
                showCancelButton: true,
                confirmButtonText: "Simpan"
            }).then((result) => {
                if (result.isConfirmed) {
                        Swal.fire({
                        position: "center",
                        icon: "success",
                        title: "Berhasil Menyimpan",
                        showConfirmButton: false,
                        timer: 1500
                        }).then((result) =>{
                              this.modalClose();
                        });
                }
            });  
    },
    resetFilter(){
      this.pilUpbjjChanged=false;
      this.pilUpbjj="";
      this.pilKategori=""
      this.outStok = false;
      this.underStok = false;
    }

  },
  watch:{
    pilUpbjj(newVal,oldVal){
      this.pilUpbjjChanged=true
    }
  }
});

