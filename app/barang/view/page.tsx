"use client";
import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";

//buat interface untuk field dan tipe data
interface Barang {
  id: number;
  kode: string;
  nama: string;
  harga: number;
  stok: number;
}

export default function ViewPage() {
  //buat usestate untuk menampung data api barang (get)
  //formula:
  //barang >> output data
  //setBarang >> input data

  const [barang, setBarang] = useState<Barang[]>([]);

  //buat useEffect untuk menampilkan data barang
  useEffect(() => {
    // buat arrow fungtion untuk menampilkan data barang
    const getBarang = async () => {
      //tampilkan api get barang
      const response = await axios.get("http://localhost:3000/api/barang");
      //tampilkan data barang di console
      //console.log(response.data);
      //simpan data barang ke state barang
      setBarang(response.data.data);
    };
    //Panggil fungsi getBarang untuk menampilkan data barang
    getBarang();
  }, []);

  // buat fungsi format rupiah
  const formatRupiah = (angka: number) => {
    return new Intl.NumberFormat("id-ID",{
      // style: "currency",
      // currency: "IDR",
    }).format(angka);
  };
  return (
    <>
      <div className="text-xl font-bold">Tampil Data Barang Lagi Dong</div>
      {/* Buat tombol untuk tambah data */}
      <div className="my-3 lg:text-right sm:text-left text-center">
        {/* <a href="./add" className="btn btn-success text-white">Tambah Barang</a> */}
        <Link href="./add" className="btn btn-success text-white sm:w-auto w-full">Tambah Barang</Link>
      </div>

     <div className="overflow-x-auto">
  <table className="table">
    {/* head */}
    <thead>
      <tr className="text-slate-500 text-center">
        <th className="border border-rose-950">Kode</th>
        <th className="border-t border-t-rose-950 border-b border-b-rose-950">Nama</th>
        <th className="border border-rose-950">Harga (Rp)</th>
        <th className="border-t border-t-rose-950 border-r border-r-rose-950 border-b border-b-rose-950">Stok</th>
      </tr>
    </thead>
    <tbody>
      {/* {/tampilkan data barang di state setbarang/} */}
      {barang.map((item) => (
         <tr key={item.id} className="hover:bg-amber-100">
          <td className="text-center w-[5%]">{item.kode}</td>
          <td className="w-[80%]">{item.nama}</td>
          <td className="text-right w-[10%]">{formatRupiah(item.harga)}</td>
          <td className="text-center w-[5%]">{item.stok}</td>
        </tr>
      ))}

    </tbody>
  </table>
</div>
    </>
  );
}
