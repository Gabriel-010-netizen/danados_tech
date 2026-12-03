// Lista dos produtos do site.
// Para cadastrar um preço, troque null pelo valor. Exemplo: preco: 199.90

const produtos = [

    // PC Gamer
    {
        id: "pcgamer-01",
        nome: "PC gamer Ryzen 5 RTX 4060",
        preco: 5200.0,
        categoria: "PC Gamer",
        imagem: "img/pc1.jpeg",
        pagina: "produtos/pcgamer/produto-pcgamer-01.html"
    },
    {
        id: "pcgamer-02",
        nome: "PC gamer i5 RTX 4060",
        preco: 5300.0,
        categoria: "PC Gamer",
        imagem: "img/pc2.jpeg",
        pagina: "produtos/pcgamer/produto-pcgamer-02.html"
    },
    {
        id: "pcgamer-03",
        nome: "PC gamer Ryzen 7 RTX 4070",
        preco: 7800.0,
        categoria: "PC Gamer",
        imagem: "img/pc3.jpeg",
        pagina: "produtos/pcgamer/produto-pcgamer-03.html"
    },
    {
        id: "pcgamer-04",
        nome: "PC gamer i7 RTX 4070",
        preco: 8100.0,
        categoria: "PC Gamer",
        imagem: "img/pc4.jpeg",
        pagina: "produtos/pcgamer/produto-pcgamer-04.html"
    },
    {
        id: "pcgamer-05",
        nome: "PC gamer de entrada",
        preco: 2900.0,
        categoria: "PC Gamer",
        imagem: "img/pc5.jpeg",
        pagina: "produtos/pcgamer/produto-pcgamer-05.html"
    },
    {
        id: "pcgamer-06",
        nome: "PC gamer barato",
        preco: 2400.0,
        categoria: "PC Gamer",
        imagem: "img/pc6.jpeg",
        pagina: "produtos/pcgamer/produto-pcgamer-06.html"
    },
    {
        id: "pcgamer-07",
        nome: "PC gamer RX 7600",
        preco: 4700.0,
        categoria: "PC Gamer",
        imagem: "img/pc1.jpeg",
        pagina: "produtos/pcgamer/produto-pcgamer-07.html"
    },
    {
        id: "pcgamer-08",
        nome: "PC gamer Ryzen 5 5600",
        preco: 3600.0,
        categoria: "PC Gamer",
        imagem: "img/pc2.jpeg",
        pagina: "produtos/pcgamer/produto-pcgamer-08.html"
    },
    {
        id: "pcgamer-09",
        nome: "PC gamer i3 GTX 1650",
        preco: 2500.0,
        categoria: "PC Gamer",
        imagem: "img/pc3.jpeg",
        pagina: "produtos/pcgamer/produto-pcgamer-09.html"
    },
    {
        id: "pcgamer-10",
        nome: "PC gamer 16GB RAM SSD",
        preco: 3200.0,
        categoria: "PC Gamer",
        imagem: "img/pc4.jpeg",
        pagina: "produtos/pcgamer/produto-pcgamer-10.html"
    },
    {
        id: "pcgamer-11",
        nome: "PC gamer 32GB RAM",
        preco: 6200.0,
        categoria: "PC Gamer",
        imagem: "img/pc5.jpeg",
        pagina: "produtos/pcgamer/produto-pcgamer-11.html"
    },
    {
        id: "pcgamer-12",
        nome: "PC gamer branco",
        preco: 5600.0,
        categoria: "PC Gamer",
        imagem: "img/pc6.jpeg",
        pagina: "produtos/pcgamer/produto-pcgamer-12.html"
    },
    {
        id: "pcgamer-13",
        nome: "PC gamer RGB",
        preco: 4400.0,
        categoria: "PC Gamer",
        imagem: "img/pc1.jpeg",
        pagina: "produtos/pcgamer/produto-pcgamer-13.html"
    },
    {
        id: "pcgamer-14",
        nome: "PC gamer completo com monitor",
        preco: 5800.0,
        categoria: "PC Gamer",
        imagem: "img/pc2.jpeg",
        pagina: "produtos/pcgamer/produto-pcgamer-14.html"
    },
    {
        id: "pcgamer-15",
        nome: "PC gamer para streaming",
        preco: 7400.0,
        categoria: "PC Gamer",
        imagem: "img/pc3.jpeg",
        pagina: "produtos/pcgamer/produto-pcgamer-15.html"
    },
    {
        id: "pcgamer-16",
        nome: "PC gamer RTX 5060",
        preco: 6300.0,
        categoria: "PC Gamer",
        imagem: "img/pc4.jpeg",
        pagina: "produtos/pcgamer/produto-pcgamer-16.html"
    },
    {
        id: "pcgamer-17",
        nome: "PC gamer RTX 5070",
        preco: 8900.0,
        categoria: "PC Gamer",
        imagem: "img/pc5.jpeg",
        pagina: "produtos/pcgamer/produto-pcgamer-17.html"
    },
    {
        id: "pcgamer-18",
        nome: "PC gamer Ryzen 7 7800X3D",
        preco: 9500.0,
        categoria: "PC Gamer",
        imagem: "img/pc6.jpeg",
        pagina: "produtos/pcgamer/produto-pcgamer-18.html"
    },
    {
        id: "pcgamer-19",
        nome: "PC gamer mini ITX",
        preco: 6800.0,
        categoria: "PC Gamer",
        imagem: "img/pc1.jpeg",
        pagina: "produtos/pcgamer/produto-pcgamer-19.html"
    },
    {
        id: "pcgamer-20",
        nome: "PC gamer custo-benefício",
        preco: 4300.0,
        categoria: "PC Gamer",
        imagem: "img/pc2.jpeg",
        pagina: "produtos/pcgamer/produto-pcgamer-20.html"
    },

    // Notebooks
    {
        id: "notebooks-01",
        nome: "Notebook gamer",
        preco: 4800.0,
        categoria: "Notebooks",
        imagem: "img/notebook acer.jpeg",
        pagina: "produtos/notebooks/produto-notebooks-01.html"
    },
    {
        id: "notebooks-02",
        nome: "Notebook gamer RTX 4050",
        preco: 5600.0,
        categoria: "Notebooks",
        imagem: "img/notebook asus.jpeg",
        pagina: "produtos/notebooks/produto-notebooks-02.html"
    },
    {
        id: "notebooks-03",
        nome: "Notebook i5 16GB",
        preco: 3300.0,
        categoria: "Notebooks",
        imagem: "img/notebook asus2.jpeg",
        pagina: "produtos/notebooks/produto-notebooks-03.html"
    },
    {
        id: "notebooks-04",
        nome: "Notebook Ryzen 5",
        preco: 3100.0,
        categoria: "Notebooks",
        imagem: "img/notebook lenovo.jpeg",
        pagina: "produtos/notebooks/produto-notebooks-04.html"
    },
    {
        id: "notebooks-05",
        nome: "Notebook Ryzen 7",
        preco: 4100.0,
        categoria: "Notebooks",
        imagem: "img/notebook lenovo2.jpeg",
        pagina: "produtos/notebooks/produto-notebooks-05.html"
    },
    {
        id: "notebooks-06",
        nome: "Notebook i7",
        preco: 4500.0,
        categoria: "Notebooks",
        imagem: "img/notebook msi.jpeg",
        pagina: "produtos/notebooks/produto-notebooks-06.html"
    },
    {
        id: "notebooks-07",
        nome: "Notebook SSD 512GB",
        preco: 2950.0,
        categoria: "Notebooks",
        imagem: "img/notebook acer.jpeg",
        pagina: "produtos/notebooks/produto-notebooks-07.html"
    },
    {
        id: "notebooks-08",
        nome: "Notebook barato",
        preco: 2100.0,
        categoria: "Notebooks",
        imagem: "img/notebook asus.jpeg",
        pagina: "produtos/notebooks/produto-notebooks-08.html"
    },
    {
        id: "notebooks-09",
        nome: "Notebook para estudante",
        preco: 2450.0,
        categoria: "Notebooks",
        imagem: "img/notebook asus2.jpeg",
        pagina: "produtos/notebooks/produto-notebooks-09.html"
    },
    {
        id: "notebooks-10",
        nome: "Notebook para trabalho",
        preco: 3400.0,
        categoria: "Notebooks",
        imagem: "img/notebook lenovo.jpeg",
        pagina: "produtos/notebooks/produto-notebooks-10.html"
    },
    {
        id: "notebooks-11",
        nome: "Notebook 15.6 polegadas",
        preco: 2850.0,
        categoria: "Notebooks",
        imagem: "img/notebook lenovo2.jpeg",
        pagina: "produtos/notebooks/produto-notebooks-11.html"
    },
    {
        id: "notebooks-12",
        nome: "Notebook 14 polegadas",
        preco: 3200.0,
        categoria: "Notebooks",
        imagem: "img/notebook msi.jpeg",
        pagina: "produtos/notebooks/produto-notebooks-12.html"
    },
    {
        id: "notebooks-13",
        nome: "Notebook Acer Aspire",
        preco: 2800.0,
        categoria: "Notebooks",
        imagem: "img/notebook acer.jpeg",
        pagina: "produtos/notebooks/produto-notebooks-13.html"
    },
    {
        id: "notebooks-14",
        nome: "Notebook Lenovo IdeaPad",
        preco: 2900.0,
        categoria: "Notebooks",
        imagem: "img/notebook lenovo.jpeg",
        pagina: "produtos/notebooks/produto-notebooks-14.html"
    },
    {
        id: "notebooks-15",
        nome: "Notebook Dell Inspiron",
        preco: 3600.0,
        categoria: "Notebooks",
        imagem: "img/notebook asus2.jpeg",
        pagina: "produtos/notebooks/produto-notebooks-15.html"
    },
    {
        id: "notebooks-16",
        nome: "Notebook Samsung Galaxy Book",
        preco: 3500.0,
        categoria: "Notebooks",
        imagem: "img/notebook lenovo.jpeg",
        pagina: "produtos/notebooks/produto-notebooks-16.html"
    },
    {
        id: "notebooks-17",
        nome: "Notebook Asus Vivobook",
        preco: 3150.0,
        categoria: "Notebooks",
        imagem: "img/notebook asus.jpeg",
        pagina: "produtos/notebooks/produto-notebooks-17.html"
    },
    {
        id: "notebooks-18",
        nome: "Notebook gamer Acer Nitro",
        preco: 5100.0,
        categoria: "Notebooks",
        imagem: "img/notebook acer.jpeg",
        pagina: "produtos/notebooks/produto-notebooks-18.html"
    },
    {
        id: "notebooks-19",
        nome: "MacBook Air",
        preco: 7500.0,
        categoria: "Notebooks",
        imagem: "img/notebook acer.jpeg",
        pagina: "produtos/notebooks/produto-notebooks-19.html"
    },
    {
        id: "notebooks-20",
        nome: "Notebook 2 em 1",
        preco: 3900.0,
        categoria: "Notebooks",
        imagem: "img/notebook asus.jpeg",
        pagina: "produtos/notebooks/produto-notebooks-20.html"
    },

    // Hardware
    {
        id: "hardware-01",
        nome: "Placa de vídeo RTX 4060",
        preco: 2100.0,
        categoria: "Hardware",
        imagem: "img/gpu_generic.png",
        pagina: "produtos/hardware/produto-hardware-01.html"
    },
    {
        id: "hardware-02",
        nome: "Placa de vídeo RX 7600",
        preco: 1850.0,
        categoria: "Hardware",
        imagem: "img/gpu_generic.png",
        pagina: "produtos/hardware/produto-hardware-02.html"
    },
    {
        id: "hardware-03",
        nome: "Placa de vídeo RTX 5060",
        preco: 2700.0,
        categoria: "Hardware",
        imagem: "img/gpu_generic.png",
        pagina: "produtos/hardware/produto-hardware-03.html"
    },
    {
        id: "hardware-04",
        nome: "Processador Ryzen 5 5600",
        preco: 850.0,
        categoria: "Hardware",
        imagem: "img/processador.jpeg",
        pagina: "produtos/hardware/produto-hardware-04.html"
    },
    {
        id: "hardware-05",
        nome: "Processador Ryzen 7 7800X3D",
        preco: 2800.0,
        categoria: "Hardware",
        imagem: "img/processador.jpeg",
        pagina: "produtos/hardware/produto-hardware-05.html"
    },
    {
        id: "hardware-06",
        nome: "Processador Intel Core i5",
        preco: 1200.0,
        categoria: "Hardware",
        imagem: "img/processador.jpeg",
        pagina: "produtos/hardware/produto-hardware-06.html"
    },
    {
        id: "hardware-07",
        nome: "Processador Intel Core i7",
        preco: 2100.0,
        categoria: "Hardware",
        imagem: "img/processador.jpeg",
        pagina: "produtos/hardware/produto-hardware-07.html"
    },
    {
        id: "hardware-08",
        nome: "Placa-mãe B550",
        preco: 850.0,
        categoria: "Hardware",
        imagem: "img/placa mae.jpeg",
        pagina: "produtos/hardware/produto-hardware-08.html"
    },
    {
        id: "hardware-09",
        nome: "Placa-mãe B650",
        preco: 1300.0,
        categoria: "Hardware",
        imagem: "img/placa mae.jpeg",
        pagina: "produtos/hardware/produto-hardware-09.html"
    },
    {
        id: "hardware-10",
        nome: "Placa-mãe B760",
        preco: 1100.0,
        categoria: "Hardware",
        imagem: "img/placa mae.jpeg",
        pagina: "produtos/hardware/produto-hardware-10.html"
    },
    {
        id: "hardware-11",
        nome: "Memória RAM DDR4 16GB",
        preco: 280.0,
        categoria: "Hardware",
        imagem: "img/memoria ram.jpeg",
        pagina: "produtos/hardware/produto-hardware-11.html"
    },
    {
        id: "hardware-12",
        nome: "Memória RAM DDR5 32GB",
        preco: 850.0,
        categoria: "Hardware",
        imagem: "img/memoria ram.jpeg",
        pagina: "produtos/hardware/produto-hardware-12.html"
    },
    {
        id: "hardware-13",
        nome: "SSD NVMe 1TB",
        preco: 480.0,
        categoria: "Hardware",
        imagem: "img/ssd.jpeg",
        pagina: "produtos/hardware/produto-hardware-13.html"
    },
    {
        id: "hardware-14",
        nome: "SSD SATA 480GB",
        preco: 220.0,
        categoria: "Hardware",
        imagem: "img/ssd.jpeg",
        pagina: "produtos/hardware/produto-hardware-14.html"
    },
    {
        id: "hardware-15",
        nome: "HD 2TB",
        preco: 360.0,
        categoria: "Hardware",
        imagem: "img/hd_2tb.png",
        pagina: "produtos/hardware/produto-hardware-15.html"
    },
    {
        id: "hardware-16",
        nome: "Fonte 650W 80 Plus",
        preco: 380.0,
        categoria: "Hardware",
        imagem: "img/fonte.jpeg",
        pagina: "produtos/hardware/produto-hardware-16.html"
    },
    {
        id: "hardware-17",
        nome: "Fonte 750W",
        preco: 490.0,
        categoria: "Hardware",
        imagem: "img/fonte.jpeg",
        pagina: "produtos/hardware/produto-hardware-17.html"
    },
    {
        id: "hardware-18",
        nome: "Gabinete gamer",
        preco: 320.0,
        categoria: "Hardware",
        imagem: "img/pc1.jpeg",
        pagina: "produtos/hardware/produto-hardware-18.html"
    },
    {
        id: "hardware-19",
        nome: "Water cooler",
        preco: 450.0,
        categoria: "Hardware",
        imagem: "img/water_cooler.png",
        pagina: "produtos/hardware/produto-hardware-19.html"
    },
    {
        id: "hardware-20",
        nome: "Air cooler processador",
        preco: 160.0,
        categoria: "Hardware",
        imagem: "img/air_cooler.png",
        pagina: "produtos/hardware/produto-hardware-20.html"
    },

    // Periféricos
    {
        id: "perifericos-01",
        nome: "Teclado mecânico",
        preco: 260.0,
        categoria: "Periféricos",
        imagem: "img/teclado logitech.jpeg",
        pagina: "produtos/perifericos/produto-perifericos-01.html"
    },
    {
        id: "perifericos-02",
        nome: "Teclado gamer Redragon",
        preco: 220.0,
        categoria: "Periféricos",
        imagem: "img/teclado razor.jpeg",
        pagina: "produtos/perifericos/produto-perifericos-02.html"
    },
    {
        id: "perifericos-03",
        nome: "Mouse gamer",
        preco: 150.0,
        categoria: "Periféricos",
        imagem: "img/mouse.jpeg",
        pagina: "produtos/perifericos/produto-perifericos-03.html"
    },
    {
        id: "perifericos-04",
        nome: "Mouse sem fio",
        preco: 190.0,
        categoria: "Periféricos",
        imagem: "img/mouse.jpeg",
        pagina: "produtos/perifericos/produto-perifericos-04.html"
    },
    {
        id: "perifericos-05",
        nome: "Mousepad gamer",
        preco: 80.0,
        categoria: "Periféricos",
        imagem: "img/mousepad_gamer.png",
        pagina: "produtos/perifericos/produto-perifericos-05.html"
    },
    {
        id: "perifericos-06",
        nome: "Headset gamer",
        preco: 250.0,
        categoria: "Periféricos",
        imagem: "img/fone.jpeg",
        pagina: "produtos/perifericos/produto-perifericos-06.html"
    },
    {
        id: "perifericos-07",
        nome: "Fone de ouvido Bluetooth",
        preco: 180.0,
        categoria: "Periféricos",
        imagem: "img/fone.jpeg",
        pagina: "produtos/perifericos/produto-perifericos-07.html"
    },
    {
        id: "perifericos-08",
        nome: "Monitor gamer 144Hz",
        preco: 1250.0,
        categoria: "Periféricos",
        imagem: "img/monitor_gamer.png",
        pagina: "produtos/perifericos/produto-perifericos-08.html"
    },
    {
        id: "perifericos-09",
        nome: "Monitor 24 polegadas",
        preco: 850.0,
        categoria: "Periféricos",
        imagem: "img/monitor_gamer.png",
        pagina: "produtos/perifericos/produto-perifericos-09.html"
    },
    {
        id: "perifericos-10",
        nome: "Monitor 27 polegadas",
        preco: 1450.0,
        categoria: "Periféricos",
        imagem: "img/monitor_gamer.png",
        pagina: "produtos/perifericos/produto-perifericos-10.html"
    },
    {
        id: "perifericos-11",
        nome: "Monitor ultrawide",
        preco: 1650.0,
        categoria: "Periféricos",
        imagem: "img/monitor_ultrawide.png",
        pagina: "produtos/perifericos/produto-perifericos-11.html"
    },
    {
        id: "perifericos-12",
        nome: "Webcam Full HD",
        preco: 210.0,
        categoria: "Periféricos",
        imagem: "img/webcam.jpeg",
        pagina: "produtos/perifericos/produto-perifericos-12.html"
    },
    {
        id: "perifericos-13",
        nome: "Microfone condensador USB",
        preco: 320.0,
        categoria: "Periféricos",
        imagem: "img/microfone_usb.png",
        pagina: "produtos/perifericos/produto-perifericos-13.html"
    },
    {
        id: "perifericos-14",
        nome: "Cadeira gamer",
        preco: 1100.0,
        categoria: "Periféricos",
        imagem: "img/cadeira_gamer.png",
        pagina: "produtos/perifericos/produto-perifericos-14.html"
    },
    {
        id: "perifericos-15",
        nome: "Mesa gamer",
        preco: 650.0,
        categoria: "Periféricos",
        imagem: "img/mesa_gamer.png",
        pagina: "produtos/perifericos/produto-perifericos-15.html"
    },
    {
        id: "perifericos-16",
        nome: "Controle PS5",
        preco: 450.0,
        categoria: "Periféricos",
        imagem: "img/controle_branco.png",
        pagina: "produtos/perifericos/produto-perifericos-16.html"
    },
    {
        id: "perifericos-17",
        nome: "Controle Xbox",
        preco: 420.0,
        categoria: "Periféricos",
        imagem: "img/controle_preto.png",
        pagina: "produtos/perifericos/produto-perifericos-17.html"
    },
    {
        id: "perifericos-18",
        nome: "Caixa de som gamer",
        preco: 140.0,
        categoria: "Periféricos",
        imagem: "img/caixa_som_gamer.png",
        pagina: "produtos/perifericos/produto-perifericos-18.html"
    },
    {
        id: "perifericos-19",
        nome: "Hub USB",
        preco: 90.0,
        categoria: "Periféricos",
        imagem: "img/hub_usb.png",
        pagina: "produtos/perifericos/produto-perifericos-19.html"
    },
    {
        id: "perifericos-20",
        nome: "Suporte de monitor",
        preco: 160.0,
        categoria: "Periféricos",
        imagem: "img/suporte_monitor.png",
        pagina: "produtos/perifericos/produto-perifericos-20.html"
    },

    // Smartphones
    {
        id: "smartphones-01",
        nome: "Samsung Galaxy S25",
        preco: 4600.0,
        categoria: "Smartphones",
        imagem: "img/celulars25.jpeg",
        pagina: "produtos/smartphones/produto-smartphones-01.html"
    },
    {
        id: "smartphones-02",
        nome: "Samsung Galaxy A56",
        preco: 2500.0,
        categoria: "Smartphones",
        imagem: "img/celular samsung.jpeg",
        pagina: "produtos/smartphones/produto-smartphones-02.html"
    },
    {
        id: "smartphones-03",
        nome: "Samsung Galaxy A36",
        preco: 1900.0,
        categoria: "Smartphones",
        imagem: "img/celular samsung.jpeg",
        pagina: "produtos/smartphones/produto-smartphones-03.html"
    },
    {
        id: "smartphones-04",
        nome: "iPhone 16",
        preco: 4900.0,
        categoria: "Smartphones",
        imagem: "img/iphone16.jpeg",
        pagina: "produtos/smartphones/produto-smartphones-04.html"
    },
    {
        id: "smartphones-05",
        nome: "iPhone 15",
        preco: 4200.0,
        categoria: "Smartphones",
        imagem: "img/iphone16.jpeg",
        pagina: "produtos/smartphones/produto-smartphones-05.html"
    },
    {
        id: "smartphones-06",
        nome: "iPhone 17",
        preco: 6200.0,
        categoria: "Smartphones",
        imagem: "img/iphone16.jpeg",
        pagina: "produtos/smartphones/produto-smartphones-06.html"
    },
    {
        id: "smartphones-07",
        nome: "Xiaomi Redmi Note 14",
        preco: 1550.0,
        categoria: "Smartphones",
        imagem: "img/celular redmi.jpeg",
        pagina: "produtos/smartphones/produto-smartphones-07.html"
    },
    {
        id: "smartphones-08",
        nome: "Xiaomi Poco X7",
        preco: 2100.0,
        categoria: "Smartphones",
        imagem: "img/celular poco.jpeg",
        pagina: "produtos/smartphones/produto-smartphones-08.html"
    },
    {
        id: "smartphones-09",
        nome: "Motorola Moto G85",
        preco: 1750.0,
        categoria: "Smartphones",
        imagem: "img/celular motorola.jpeg",
        pagina: "produtos/smartphones/produto-smartphones-09.html"
    },
    {
        id: "smartphones-10",
        nome: "Motorola Edge",
        preco: 2600.0,
        categoria: "Smartphones",
        imagem: "img/celular motorola.jpeg",
        pagina: "produtos/smartphones/produto-smartphones-10.html"
    },
    {
        id: "smartphones-11",
        nome: "Smartphone 256GB",
        preco: 1800.0,
        categoria: "Smartphones",
        imagem: "img/celular samsung.jpeg",
        pagina: "produtos/smartphones/produto-smartphones-11.html"
    },
    {
        id: "smartphones-12",
        nome: "Smartphone 5G",
        preco: 1650.0,
        categoria: "Smartphones",
        imagem: "img/celular samsung.jpeg",
        pagina: "produtos/smartphones/produto-smartphones-12.html"
    },
    {
        id: "smartphones-13",
        nome: "Smartphone barato",
        preco: 950.0,
        categoria: "Smartphones",
        imagem: "img/celular samsung.jpeg",
        pagina: "produtos/smartphones/produto-smartphones-13.html"
    },
    {
        id: "smartphones-14",
        nome: "Smartphone gamer",
        preco: 2400.0,
        categoria: "Smartphones",
        imagem: "img/celular samsung.jpeg",
        pagina: "produtos/smartphones/produto-smartphones-14.html"
    },
    {
        id: "smartphones-15",
        nome: "Celular bateria 5000mAh",
        preco: 1200.0,
        categoria: "Smartphones",
        imagem: "img/celular samsung.jpeg",
        pagina: "produtos/smartphones/produto-smartphones-15.html"
    },
    {
        id: "smartphones-16",
        nome: "Samsung Galaxy Z Flip",
        preco: 4400.0,
        categoria: "Smartphones",
        imagem: "img/celular samsung.jpeg",
        pagina: "produtos/smartphones/produto-smartphones-16.html"
    },
    {
        id: "smartphones-17",
        nome: "Motorola Razr",
        preco: 4100.0,
        categoria: "Smartphones",
        imagem: "img/celular motorola.jpeg",
        pagina: "produtos/smartphones/produto-smartphones-17.html"
    },
    {
        id: "smartphones-18",
        nome: "Realme",
        preco: 1500.0,
        categoria: "Smartphones",
        imagem: "img/celular samsung.jpeg",
        pagina: "produtos/smartphones/produto-smartphones-18.html"
    },
    {
        id: "smartphones-19",
        nome: "Celular Android 128GB",
        preco: 1100.0,
        categoria: "Smartphones",
        imagem: "img/celular samsung.jpeg",
        pagina: "produtos/smartphones/produto-smartphones-19.html"
    },
    {
        id: "smartphones-20",
        nome: "iPhone 17 Pro",
        preco: 8500.0,
        categoria: "Smartphones",
        imagem: "img/iphone16.jpeg",
        pagina: "produtos/smartphones/produto-smartphones-20.html"
    },

    // TVs
    {
        id: "tvs-01",
        nome: "Smart TV 32 polegadas",
        preco: 1250.0,
        categoria: "TVs",
        imagem: "img/tv1.jpeg",
        pagina: "produtos/tvs/produto-tvs-01.html"
    },
    {
        id: "tvs-02",
        nome: "Smart TV 43 polegadas 4K",
        preco: 1850.0,
        categoria: "TVs",
        imagem: "img/tv2.jpeg",
        pagina: "produtos/tvs/produto-tvs-02.html"
    },
    {
        id: "tvs-03",
        nome: "Smart TV 50 polegadas 4K",
        preco: 2300.0,
        categoria: "TVs",
        imagem: "img/tv samsung2.jpeg",
        pagina: "produtos/tvs/produto-tvs-03.html"
    },
    {
        id: "tvs-04",
        nome: "Smart TV 55 polegadas 4K",
        preco: 2800.0,
        categoria: "TVs",
        imagem: "img/tv1.jpeg",
        pagina: "produtos/tvs/produto-tvs-04.html"
    },
    {
        id: "tvs-05",
        nome: "Smart TV 65 polegadas 4K",
        preco: 3800.0,
        categoria: "TVs",
        imagem: "img/tv2.jpeg",
        pagina: "produtos/tvs/produto-tvs-05.html"
    },
    {
        id: "tvs-06",
        nome: "Smart TV 75 polegadas",
        preco: 5500.0,
        categoria: "TVs",
        imagem: "img/tv samsung2.jpeg",
        pagina: "produtos/tvs/produto-tvs-06.html"
    },
    {
        id: "tvs-07",
        nome: "Smart TV 85 polegadas",
        preco: 8500.0,
        categoria: "TVs",
        imagem: "img/tv1.jpeg",
        pagina: "produtos/tvs/produto-tvs-07.html"
    },
    {
        id: "tvs-08",
        nome: "TV OLED 55 polegadas",
        preco: 5200.0,
        categoria: "TVs",
        imagem: "img/tv lg.jpeg",
        pagina: "produtos/tvs/produto-tvs-08.html"
    },
    {
        id: "tvs-09",
        nome: "TV OLED 65 polegadas",
        preco: 7600.0,
        categoria: "TVs",
        imagem: "img/tv lg.jpeg",
        pagina: "produtos/tvs/produto-tvs-09.html"
    },
    {
        id: "tvs-10",
        nome: "TV QLED 55 polegadas",
        preco: 3500.0,
        categoria: "TVs",
        imagem: "img/tv samsung.jpeg",
        pagina: "produtos/tvs/produto-tvs-10.html"
    },
    {
        id: "tvs-11",
        nome: "TV QLED 65 polegadas",
        preco: 4700.0,
        categoria: "TVs",
        imagem: "img/tv samsung.jpeg",
        pagina: "produtos/tvs/produto-tvs-11.html"
    },
    {
        id: "tvs-12",
        nome: "TV Mini LED",
        preco: 5800.0,
        categoria: "TVs",
        imagem: "img/tv samsung2.jpeg",
        pagina: "produtos/tvs/produto-tvs-12.html"
    },
    {
        id: "tvs-13",
        nome: "TV Samsung 4K",
        preco: 2600.0,
        categoria: "TVs",
        imagem: "img/tv samsung.jpeg",
        pagina: "produtos/tvs/produto-tvs-13.html"
    },
    {
        id: "tvs-14",
        nome: "TV LG 4K",
        preco: 2550.0,
        categoria: "TVs",
        imagem: "img/tv lg.jpeg",
        pagina: "produtos/tvs/produto-tvs-14.html"
    },
    {
        id: "tvs-15",
        nome: "TV TCL 4K",
        preco: 2350.0,
        categoria: "TVs",
        imagem: "img/tv tcl.jpeg",
        pagina: "produtos/tvs/produto-tvs-15.html"
    },
    {
        id: "tvs-16",
        nome: "TV Philips 4K",
        preco: 2400.0,
        categoria: "TVs",
        imagem: "img/tv1.jpeg",
        pagina: "produtos/tvs/produto-tvs-16.html"
    },
    {
        id: "tvs-17",
        nome: "TV AOC 4K",
        preco: 2200.0,
        categoria: "TVs",
        imagem: "img/tv2.jpeg",
        pagina: "produtos/tvs/produto-tvs-17.html"
    },
    {
        id: "tvs-18",
        nome: "TV Hisense 4K",
        preco: 2450.0,
        categoria: "TVs",
        imagem: "img/tv samsung2.jpeg",
        pagina: "produtos/tvs/produto-tvs-18.html"
    },
    {
        id: "tvs-19",
        nome: "TV Sony Bravia",
        preco: 4800.0,
        categoria: "TVs",
        imagem: "img/tv1.jpeg",
        pagina: "produtos/tvs/produto-tvs-19.html"
    },
    {
        id: "tvs-20",
        nome: "TV 8K",
        preco: 12000.0,
        categoria: "TVs",
        imagem: "img/tv2.jpeg",
        pagina: "produtos/tvs/produto-tvs-20.html"
    },

    // Consoles
    {
        id: "consoles-01",
        nome: "Nintendo Switch 2",
        preco: 4500.0,
        categoria: "Consoles",
        imagem: "img/switch2.jpeg",
        pagina: "produtos/consoles/produto-consoles-01.html"
    },
    {
        id: "consoles-02",
        nome: "Nintendo Switch 2 Mario Kart World",
        preco: 4900.0,
        categoria: "Consoles",
        imagem: "img/switch2.jpeg",
        pagina: "produtos/consoles/produto-consoles-02.html"
    },
    {
        id: "consoles-03",
        nome: "PS5 Pro",
        preco: 7600.0,
        categoria: "Consoles",
        imagem: "img/ps5pro.jpeg",
        pagina: "produtos/consoles/produto-consoles-03.html"
    },
    {
        id: "consoles-04",
        nome: "MSI Claw 8 AI",
        preco: 7200.0,
        categoria: "Consoles",
        imagem: "img/console_portatil.png",
        pagina: "produtos/consoles/produto-consoles-04.html"
    },
    {
        id: "consoles-05",
        nome: "PS5 Slim",
        preco: 4200.0,
        categoria: "Consoles",
        imagem: "img/ps5slim.jpeg",
        pagina: "produtos/consoles/produto-consoles-05.html"
    },
    {
        id: "consoles-06",
        nome: "PlayStation 5 Slim edição digital",
        preco: 4100.0,
        categoria: "Consoles",
        imagem: "img/ps5slim.jpeg",
        pagina: "produtos/consoles/produto-consoles-06.html"
    },
    {
        id: "consoles-07",
        nome: "PlayStation 5 Slim com leitor de disco",
        preco: 4600.0,
        categoria: "Consoles",
        imagem: "img/ps5slim.jpeg",
        pagina: "produtos/consoles/produto-consoles-07.html"
    },
    {
        id: "consoles-08",
        nome: "PS5 Slim 1TB",
        preco: 4400.0,
        categoria: "Consoles",
        imagem: "img/ps5slim.jpeg",
        pagina: "produtos/consoles/produto-consoles-08.html"
    },
    {
        id: "consoles-09",
        nome: "Xbox Series X",
        preco: 4900.0,
        categoria: "Consoles",
        imagem: "img/xbox series x.jpeg",
        pagina: "produtos/consoles/produto-consoles-09.html"
    },
    {
        id: "consoles-10",
        nome: "Xbox Series X 2TB",
        preco: 6200.0,
        categoria: "Consoles",
        imagem: "img/xbox series x.jpeg",
        pagina: "produtos/consoles/produto-consoles-10.html"
    },
    {
        id: "consoles-11",
        nome: "Console portátil gamer",
        preco: 3500.0,
        categoria: "Consoles",
        imagem: "img/console_portatil.png",
        pagina: "produtos/consoles/produto-consoles-11.html"
    },
    {
        id: "consoles-12",
        nome: "Xbox Series S",
        preco: 3800.0,
        categoria: "Consoles",
        imagem: "img/xbox series s.jpeg",
        pagina: "produtos/consoles/produto-consoles-12.html"
    },
    {
        id: "consoles-13",
        nome: "Xbox Series S 512GB",
        preco: 3800.0,
        categoria: "Consoles",
        imagem: "img/xbox series s.jpeg",
        pagina: "produtos/consoles/produto-consoles-13.html"
    },
    {
        id: "consoles-14",
        nome: "Xbox Series S 1TB",
        preco: 5000.0,
        categoria: "Consoles",
        imagem: "img/xbox series s.jpeg",
        pagina: "produtos/consoles/produto-consoles-14.html"
    },
    {
        id: "consoles-15",
        nome: "ROG Xbox Ally",
        preco: 5400.0,
        categoria: "Consoles",
        imagem: "img/console_portatil.png",
        pagina: "produtos/consoles/produto-consoles-15.html"
    },
    {
        id: "consoles-16",
        nome: "ROG Xbox Ally X",
        preco: 7500.0,
        categoria: "Consoles",
        imagem: "img/console_portatil.png",
        pagina: "produtos/consoles/produto-consoles-16.html"
    },
    {
        id: "consoles-17",
        nome: "ROG Ally X",
        preco: 6800.0,
        categoria: "Consoles",
        imagem: "img/console_portatil.png",
        pagina: "produtos/consoles/produto-consoles-17.html"
    },
    {
        id: "consoles-18",
        nome: "Steam Deck OLED",
        preco: 5200.0,
        categoria: "Consoles",
        imagem: "img/console_portatil.png",
        pagina: "produtos/consoles/produto-consoles-18.html"
    },
    {
        id: "consoles-19",
        nome: "Legion Go 2",
        preco: 6900.0,
        categoria: "Consoles",
        imagem: "img/console_portatil.png",
        pagina: "produtos/consoles/produto-consoles-19.html"
    },
    {
        id: "consoles-20",
        nome: "Nintendo Switch OLED",
        preco: 2300.0,
        categoria: "Consoles",
        imagem: "img/switch oled.jpeg",
        pagina: "produtos/consoles/produto-consoles-20.html"
    },

    // Destaques
    {
        id: "destaque-pc-gamer",
        nome: "PC Gamer",
        preco: 4500.0,
        categoria: "Destaques",
        imagem: "img/pc1.jpeg",
        pagina: "produtos/destaques/pc-gamer.html"
    },
    {
        id: "destaque-tv-lg",
        nome: "TV LG",
        preco: 7000.0,
        categoria: "Destaques",
        imagem: "img/tv lg.jpeg",
        pagina: "produtos/destaques/tv-lg.html"
    },
    {
        id: "destaque-mouse-logitech",
        nome: "Mouse Gamer Logitech G",
        preco: 800.0,
        categoria: "Destaques",
        imagem: "img/mouse.jpeg",
        pagina: "produtos/destaques/mouse-logitech.html"
    },
    {
        id: "destaque-ssd-samsung-990",
        nome: "SSD Samsung Pro NVme 990",
        preco: 2000.0,
        categoria: "Destaques",
        imagem: "img/ssd.jpeg",
        pagina: "produtos/destaques/ssd-samsung-990.html"
    },
];