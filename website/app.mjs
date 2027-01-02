import { arms, betaAt, updateNode, frameStats } from "./engine.mjs";
const $ = (id) => document.getElementById(id),
  lightColors = [
    "#345d8b",
    "#9d6018",
    "#6d6792",
    "#397764",
    "#a24f4f",
    "#586a74",
  ];
const evidenceHashes = {
  "cases/0.json":
    "71f7b1d0436f1cbf98c59bc6e6b985f4e1ba1314d05d8fe7efc487cb3162933c",
  "cases/1.json":
    "c5532240e00fda62f9133354b31cfec5c5be0bcefb918ea0ce855d01c72b8852",
  "cases/10.json":
    "1688d78f8cd29beb2b6eeca8a7921ceed4a6d6c078cf627c0557c13ace3ecc43",
  "cases/100.json":
    "4cff69e29c7af3de95808fc2c3d4aa8960eb494bd0c9148a35305259dbca67f7",
  "cases/101.json":
    "307292bd0d18f87f947e01a368bb4e195310670114f93e5d5ac1207a8abeb1ab",
  "cases/102.json":
    "1889f62c22576a36f27c8a1b0615df5c298a194c52db34c6c811f4cfffc32ea5",
  "cases/103.json":
    "cca921020b6259aff6595eb595334c8a226f6d386d2c966fc24e2c3dffffe812",
  "cases/104.json":
    "f65e77410f2f8cd43d2fa8dadaa8d5715bd238e3905b4da9fcc824ad8d8800e0",
  "cases/105.json":
    "e615da5089abf0e6877a9678265ee6efbeef53e5ac681fc53aa97194329b567f",
  "cases/106.json":
    "66df838e6919e310aa6d5a784bdaca1b7ed3e77cecdda49d8bb4664b43ba9b99",
  "cases/107.json":
    "1882427c2d3a38621dfcc44c4ece623fc6c4201a1c2aec7d9ddaccc54bbbf5f0",
  "cases/108.json":
    "1e60ed998fb3101d767a7e9958c04664aae1f30d4590833b18366e87fac76861",
  "cases/109.json":
    "7f19d86129ac0aa2d3956760ed7d5fc9fb065a6f0fe27beb65036b1b37ba57e1",
  "cases/11.json":
    "bc85fbec7da75dc03319256f342a55ea86a2ee48b35ecf8a7ed25084a567c4f0",
  "cases/110.json":
    "516f1f00f37e36439332183ef78f24388e5a395d4ec8b22b31a6455b4acab329",
  "cases/111.json":
    "aa78a808cf74db6a6b826fd54e623fed884a1dd991db2619faa337c17d30c5b9",
  "cases/112.json":
    "6817ffe01512b4769dc512e758e55e603579edcf9111d78ffad80d99c3ef167a",
  "cases/113.json":
    "e783a2eb8144f47fe2b9b44b3c3c5a92126d97038c228288360a707a8266b27c",
  "cases/114.json":
    "83c1d1798d51712a35e366f48930b4fb18db1438284b7cb9ea27d8459f67bc08",
  "cases/115.json":
    "5ad49280c47881f122209ba8a08537c1967eb307829731656c3f45edbb19f54d",
  "cases/116.json":
    "da1ded210c04267f8f88196b3c047ab1d1b13e49163447122c35d9d756534d9c",
  "cases/117.json":
    "bd9f9b74456b3b587fea9e218e3e557c7720afef89369cc25c321ed5473e5295",
  "cases/118.json":
    "27967fc58e246befa475063f83e0c45e0b20c19a0b1a7e6e17e2b5dbc89a6ebf",
  "cases/119.json":
    "b7ac8bf76fc02a7e1aca84b5cabee4a4803818ac20e0982a1c127f5e25e22ca0",
  "cases/12.json":
    "ac02640c89b88270ff0a0e6c06a9d3631276b23c1c9ddd64c649a7d03d3c3fa0",
  "cases/120.json":
    "520e26e549c80b6bca77b2f69a159e8dce3efb3831461b2af0ac7ecbba0ff479",
  "cases/121.json":
    "3a9c57fa6a958803568b9c3d46caac32429c7d532c76c043f85e7505842e65d1",
  "cases/122.json":
    "36744a99ed3758cdbf261e2c7cfb08807d998d2740fe9da18688ff37eb6ec5cc",
  "cases/123.json":
    "409ac28486b79a16653a588833d4ec4c8fb725d8a263880340b3e1aea4acd791",
  "cases/124.json":
    "35b6a8734f4bff6000ad9c2a060fe929ea1b44604c6a736878952826a3e8e61b",
  "cases/125.json":
    "7db237cad1641b8f6105cfc73aa77cb4cdc38accda15cb0826c19b755a1e63de",
  "cases/126.json":
    "f85ec63c183e733a00dfa58bf6f2a06e201bb82ec70ded46de729a9768b0d557",
  "cases/127.json":
    "c697220f265f5dafda1c67cfaa98b827fa0835edf3e1fd8da06776574117c498",
  "cases/128.json":
    "811215e58e33f872bf04114f5bbf37e0e4ecb79a8ec58b51ff60e6b410b6edd7",
  "cases/129.json":
    "70288a9159e7369ba75be1423711ddc332f971e1883aa4d62d6821dc0dde95d0",
  "cases/13.json":
    "78345331339b45f894d28a45e288f54383399d35b4833c3efc0ace6466bc292b",
  "cases/130.json":
    "ecbc06238933e4fc3976495758ae72356b82372a2ab65a125a74306acca8b8e0",
  "cases/131.json":
    "dad772e16a9f553bb2436e13b85dbd3778f1c928391fbca3f6aac52ed3fc7d76",
  "cases/132.json":
    "9bf9716d71568c4ab6f505639925ff7af00791779aaae03dc277d594018fa8a2",
  "cases/133.json":
    "0d16598436593e329bd3026e5fad557bc5a4ec6553a8001f62ff5239dc10bcab",
  "cases/134.json":
    "a2af5eba6f8c504a031218f301ada2bc8a1cd98cb7ddf2fab818da6f7760e122",
  "cases/135.json":
    "f3ff217a01a0b62fe189c88372fd762b1ae457fb427095162f9cf9cc6eca9da3",
  "cases/136.json":
    "1a8c3a73caf7fd747ddd942f2fef1738b4ab441b93dfdd42bf99edac470203a7",
  "cases/137.json":
    "ac33a1036cb272cd02226fc24e8746c1722054e2197c24a18fce3d9b51aac95a",
  "cases/138.json":
    "61076dc3fffef40f4fed4924608ece578aeee3fe1fa01525d18842dd83b993ea",
  "cases/139.json":
    "f7c437bb4bf24a5fcc706ac8345f703b654e6fca1c9f8a528e04ff0012cf8379",
  "cases/14.json":
    "d20154a6b1a0c14203015192e1c3442b07fa94347b7f4f4fbda98f933c44af20",
  "cases/140.json":
    "c1adaa27bbbd2cc8fce0e75f9ffa10696a8bc512c07924aa437b26ac46d1be0e",
  "cases/141.json":
    "47bed0ab295d4b4b38cb6910211c722ff65a66784c4aafa2a2995d606882fb26",
  "cases/142.json":
    "03b45c14b2f314a294c235ec7b5dc46dff9f2191c6fa94611e2caad2588fc2ad",
  "cases/143.json":
    "8e2cad968c44ea4b01d13a6c7814aecf5f6bf892545b622ae571cd205d6b6bc3",
  "cases/144.json":
    "778032035c79017c1707bca9c1d1d31102ae3ff6ee85868b493d0262d93d7ea5",
  "cases/145.json":
    "25a429f3f394d52d3b2bcdba1027966614209e03bd3a9568270c886910319d90",
  "cases/146.json":
    "85b76312ff4f6745164e3fb283946e726ec2296230661e8a59d72b488d9bc850",
  "cases/147.json":
    "e2ad9421d8ed0809fd7704b63f634103484dfdbbb0cfb4d0b11e011c623af478",
  "cases/148.json":
    "9697fe30594720894126bc283a68cbe7c8e511ba2c4da4c5c780c29b88107959",
  "cases/149.json":
    "4599cbf9fff3265daf7b58b17204c831a1ef52d65db7bd39e936f6d7fad0f5a6",
  "cases/15.json":
    "8c24367673260d0b9b9fc084bff7a7ad7f63fd90834524bcc3d21032765a64ea",
  "cases/150.json":
    "883216516cd87dd21c046510695802e50d3575f186ba2dc04cff5dd2dad4b536",
  "cases/151.json":
    "794e8a117e49c1d7a227710bbe301c269dcd1c6d9221d51de681930ee57d06a0",
  "cases/152.json":
    "5faad8362b5dea9325452f89bc974f79b68e49bc76059f9bff7e7388cfb595f3",
  "cases/153.json":
    "10d1888dc2f4373860e9eda9104120a357dbf9efe904b0852ee9a896cb7fafba",
  "cases/154.json":
    "b58c710029ff274121f682285c5947011475384510ecc5bb58d08c81a578f20b",
  "cases/155.json":
    "593c1adbbc162566c22cc9bac3990759edb543bf46c3c59357e0b0d92529e286",
  "cases/156.json":
    "5082f0524c5d529b75f432b8d5645d71893e1c27bda4b8824aeae8589c83fb2a",
  "cases/157.json":
    "790c4dfaeccd15fe347abd4660744168009bb44e650c0c4ffe9ed08e11c73f93",
  "cases/158.json":
    "939b142e615bc36f67b5440033ef6ffbafb07d9f072e6444afb48b1a77dd4d16",
  "cases/159.json":
    "cda87e0db081ab11e5f551dd6709c0b18c74276cd0365b3d08acfc86a9abd751",
  "cases/16.json":
    "9caf2fcc76f6c09347205de5590434e8abbbb3c814066246a79baefa68ea5757",
  "cases/160.json":
    "fe077fc63c035ca683a34bf608e693395c4c81ee8617401f70ef00247ae05f38",
  "cases/161.json":
    "e704c8f135ce6d79a1dd298a90ec9bc54c65c9125f07de91d4fa9ea076a3075f",
  "cases/162.json":
    "c7c40e76a48c974c4b4078ed4a8be8aacf4fa6cc13e687190bdd58351adcab75",
  "cases/163.json":
    "504b9483c2f2b2dcb8371eea6ff3373152b8635de3cf9229c36a7bb1d54baed0",
  "cases/164.json":
    "429a05585682688b594449a45e7df8b8d94df9b1ca1d80ff1f601693d86ad5e4",
  "cases/165.json":
    "db47547d69a8260c2ef88646964a451470ef9a493f490ffb5bb73846e046284a",
  "cases/166.json":
    "0751b4d7db927b04660fa0eb060bd2d75218e82f7b3655edc98add93c5e4ae65",
  "cases/167.json":
    "d788c707eab16f1c28a8e7334497cab0a7b3911de64ba9f40ff517b652933bfb",
  "cases/168.json":
    "863811f3d1732bd419fe753869bb4d6fbd7d5e28365069887a6067cb14cb9115",
  "cases/169.json":
    "30faaa4c7b13cc4bb265c6de5ceff001ed519bd4989766069bc106ba8f6fe517",
  "cases/17.json":
    "5a04c5873ecaec762f0c589242c0775a75be747c1c9852299fcb3c0c7a17666c",
  "cases/170.json":
    "353ddd1767f1e9ba42ae07b123e82b08ff3dc9bf5c4bc155674053f8b10638d2",
  "cases/171.json":
    "053e53ebcda195ab7a904ef88d802cfdbc2b0449a13bbcfc9fb8f6c5ede93b9d",
  "cases/172.json":
    "3915cc181cc95284f7d81551b78f6bcfbe3846b4a17c140b97ee791d0223e444",
  "cases/173.json":
    "23e5d663cf966e7dca81459ba26f01d823767a293d05f8cf2e80bb24b59716ca",
  "cases/174.json":
    "cabd99558465c0cb833240519c8162a59af8ac6b83c501d5b20f651448f9997b",
  "cases/175.json":
    "20ddb39bed640e23967569cb96db7a1932ade9b44b6c64f749b5148264bc95e1",
  "cases/176.json":
    "4f545cc47e892033f1f53f3fd1791536cd6d4c313f1434a3fcf57638ffed87c8",
  "cases/177.json":
    "0fe8a2cf3995e049764a1954fceb12d3efa38b2cc51097429e8ed9b1c7240d5b",
  "cases/178.json":
    "b21a608a7d7033e98054bb3d6e18ced1335a80006cba4d5aa528dd1ddbc99ad2",
  "cases/179.json":
    "1faba508273434fda80bc5a4d22ea0199da83182334eb90ef8522446dc54e52a",
  "cases/18.json":
    "3ec580a0d78ca605419cf165f8007b39e82443e9a29d302c88e401055438fede",
  "cases/180.json":
    "23b91ba83686f48e565b7b777313578a2887283ae48a20c3175b1af4f1ff6b28",
  "cases/181.json":
    "2213463090fd7aa45c6ee80ad5b4f2ea741bd8165a661f5ad9736768a33e3c8e",
  "cases/182.json":
    "0f7ebd16386ed64f51b6780bcb19f050678b1f2c917332e11fb8bc6f70fa0c49",
  "cases/183.json":
    "05219296ea9366d6d25ecb16d7bece57ea1a96e1964eebee26c75a5f0847b2f0",
  "cases/184.json":
    "50417bef2bf5bae4cb169e046c90c4f9e58dd669a3b75a3dc29e524ea093c611",
  "cases/185.json":
    "3bce2308b4a44405af4f9352897aab9bd1fe172a97e901c6a0d0acfce613aa11",
  "cases/186.json":
    "0aa0d846b299bcf657f713ca71467de4fb46a6d7ae74e995d1b5a00b0dad71d5",
  "cases/187.json":
    "8e55019206a38477c2a00e6d97b8f86586e8b9990a3f27fbda83a29285b37148",
  "cases/188.json":
    "89d319d6bba211bea30862887c9e6290ef9f217a645baec31f32a8c5f7886f12",
  "cases/189.json":
    "d933c84fd0fef506203b5e0961d18394d8cde4250b3c7dfbf9a458925a495c53",
  "cases/19.json":
    "36f5bdbc9793293f4ad0e2d634920c8c0a526284218dc6fe932b56d8c4b6fa88",
  "cases/190.json":
    "ed36df89cc1e640d5f826e3d763cd0271b6e92ceca60ea46c076c94e775e3a09",
  "cases/191.json":
    "8bc84518cc5da725ef54e9b2d5d83f4d4564812ce1ee7687501e8225fca59372",
  "cases/2.json":
    "d35d0a8ad8667dadfd8b5f7dc7f14aaad43cfecc816179cabab136dcda52ed6e",
  "cases/20.json":
    "b414f29bf4aa352d92b7cee5419264b121eafc393551f41f2ce0e1ce70583cf1",
  "cases/21.json":
    "09fe701820995547ce17aa770bcf1656a93afd4794a14ea89fb9c4fb623ffa9b",
  "cases/22.json":
    "e231525fe406ae4c03abff72ea39b78be3e4eebf8541367befb5dcff13b7b81e",
  "cases/23.json":
    "07fd92844e79551a592465b4e43dd341218203c116bad2d9e5352380a5682154",
  "cases/24.json":
    "86b7da9c70cb8c26af6f36e48a712588a666b492a0842803833636c85d738746",
  "cases/25.json":
    "43d8bba7d8d33f791fad352edd71226343576ee783075e9996d55f829b659c2b",
  "cases/26.json":
    "d5c48f585ee7895d07b5849727345e92f08ddd3a7a2b9b89b4fdb9d80bd2f3f1",
  "cases/27.json":
    "6af64585073c1c235b52ead0aa68cd37ed58c8baecc58328fcbdeb89a213a055",
  "cases/28.json":
    "95a67f9152b644f8f2b2dae2e161330b575f8d56a648442a9507b9b1dc5ab759",
  "cases/29.json":
    "e9dae31fb883658ca091e615ab93c7575494a37259e58f0b6e78e66d05e94019",
  "cases/3.json":
    "dd365ce7a6ef9cc6e077e315be7cfd5fc8ff110da2d1802f1b28fa4fe2c37dea",
  "cases/30.json":
    "9edf0e0cd816f36b375a19eed225815e0be0d64b4cc436fac0601119fea767b0",
  "cases/31.json":
    "5d1c6ae360b7ad130570a5aafcedac343a8d353010fef5a6138045cd575d1646",
  "cases/32.json":
    "a856c25ed69df5ab0acbaff2c5615450a60520b3b20d4de44c653a97f2faf6a5",
  "cases/33.json":
    "4393c93fd7eea957f24ddab19bd7199b4b8d6412418b38e5f03999bd932ac0f5",
  "cases/34.json":
    "43723513dae1b8270f74c9c6f77ce83311ed66fee7ad00b722aad66b33e3d6e4",
  "cases/35.json":
    "e0e176f9a7fa39088df403750e64918277ca3ea6661e0e16c7cdd2f148ac4f29",
  "cases/36.json":
    "75d412165670cdcd8a98eb1a6d2d8bc3a8cc5bbc0c6dc1a31241e56b54d36ecd",
  "cases/37.json":
    "297658ec924f118c18905fca8a9feeac558055d9d145f2bf44cb0dd980dd65af",
  "cases/38.json":
    "743f2af98c13c5f40c0c6238f50ea19ba70a4eeb13d93038a49d3d77a96fbd6e",
  "cases/39.json":
    "c025d388bd8b4e2511ddee4540e3022ee202925bebbb2e6c8b0d9b2335fc06f9",
  "cases/4.json":
    "f8e9cbbb78d1423a7b736c9aeacad847e2ce4d8bc0a10ddcac1e20fe177ab528",
  "cases/40.json":
    "9a0c6fcfa5000b7264ef75de978db8ffbedc94e294745a4ae743bdd58595ca27",
  "cases/41.json":
    "c9e582438e7604881a92e63759ce6325951947cecb6affcda3c5a475a0eb498a",
  "cases/42.json":
    "36b4ba7fd2c124135b5719cf0a25cb99dd8004bb82fe06d77c204bae899a88be",
  "cases/43.json":
    "3ee41d8a9f5e3970d8cf86daa394c9667a615935052584516c2c56a369b7fb41",
  "cases/44.json":
    "7b5af97b1c76559cbba9b24b3b536ed78880e80be4d5e626efe4fb2767340011",
  "cases/45.json":
    "ba6f10b7df92f3f65571ebc95c351351bdc2077553ab47ba91b98b4e76f4ad5d",
  "cases/46.json":
    "4703ccf9acb65e4eed71c1f1c60484d281a4ead029f977a1381c1a9429a0dc0e",
  "cases/47.json":
    "6d987a84ab18994c4802cd7605890509969890df9c2c7cbea6278ddc3636f5cf",
  "cases/48.json":
    "fba172b717b65b2f2190699177a29d16814bd77c5476bfdbf756dd71d15e9181",
  "cases/49.json":
    "235e0e23c11a68548fe74855faf9f46f9c7b616170a19485c67cad0bcdaf58da",
  "cases/5.json":
    "123bb37c58f3a42d1b9dd5098d07dc7def9a0085879afe1021175457ec0924eb",
  "cases/50.json":
    "77f3ccd64f062ffe1eaa0434a2530afebd7b984a7a626eb07e4f1cb053587188",
  "cases/51.json":
    "0ebadd8ecf05cb63799a123c4fd85f48ab7077c34809ef59f0a0c12d41d8d811",
  "cases/52.json":
    "6e5e9180fe0fed190b13a36b714800f55d7761c12e7bf5898c16f0212b0c757f",
  "cases/53.json":
    "62fc91866efbf06d0e34f4d93ad74f100a546bdff5c348d380469e304422ae0a",
  "cases/54.json":
    "b833d1f425cac105767e79612c0073eb4410e67a9318333be941575a3e6ec031",
  "cases/55.json":
    "5c2889e6b1b3749d865678ff5e5977a2f911c7c54e355dadda1bab538243d647",
  "cases/56.json":
    "d403e4a010565f325e47cef68a7cbe6209ae686d731438264d4f82d43058c492",
  "cases/57.json":
    "ed3ba88ddbbca1e87784a4e3724237a78375542efaf3db982e627827c0da434a",
  "cases/58.json":
    "e6bf1be0a04843db71d7c36dcc2189dfe341ce0efae939f586cd71ba07697a11",
  "cases/59.json":
    "14ac22357750482d117a3cc5bdf516880f2f7ad8cc71c92468e622ed8a69f488",
  "cases/6.json":
    "7ab14b54e9524bf1cd5998c9e7d1114e407572c1102be6ccb67b8d35202b674d",
  "cases/60.json":
    "4cbda0298e935df41c4b6faab339364f2b09a2a963580addf8b2bf4553460341",
  "cases/61.json":
    "2b5b729dea5150444cf3d8702b823e7942b7bfe40e267d2a3a0ae97b90ee12a0",
  "cases/62.json":
    "dd11bb3ec6da189de77ec2e393cf4794669d1b1b23de0b5a58c7f93eeb234850",
  "cases/63.json":
    "1e951779dbf1363b3430ab6ed8e4ef9fa25a686301de8636033970c93ea2c71f",
  "cases/64.json":
    "acd07ab4f7b18bb99648fc4014f39b9a4eafa046e0cba6d86fe5969cb92bbd4b",
  "cases/65.json":
    "7b9435e8c4050dae8a7596070efe64392e4989e0519045ce15ce874934200aa4",
  "cases/66.json":
    "c9b71e6860e2d11e9c1ac87efe44142e4ab28fd1f0ef4d6a184e684316f2912d",
  "cases/67.json":
    "71047903b77d755ef6ebe8a10171a3e6a3896ba3598dfeca1f621fbc9f8d7438",
  "cases/68.json":
    "ec7b944d0c65e032cc6e597151fb5eee1f53b1c4c110f39af32c6c7a3c283407",
  "cases/69.json":
    "9d260d5d2b44ebf54bec66e25028a91ab44e3c32ef4a09fd0347b27457b775d8",
  "cases/7.json":
    "373b8f9e78c31eb8f4c7272254898cf7fd2d9146bce1804911f56e452dbdb9e9",
  "cases/70.json":
    "43d9e70b4dd645e567210aaa1f5c4ad4ef1216af7460274feed02fdd58cd4182",
  "cases/71.json":
    "ebf6b6aa7ae008c6c94fca8d666f3b014a96ff35648c909cc7ee803877da32ac",
  "cases/72.json":
    "79ae3f7e1846b0699b88cd0f0c026fe323c3678a6717d41fbbbfacd60926abd2",
  "cases/73.json":
    "c0cef61eea32e8aaf37d6976264a660789078622cdf866f65a7ce5f5090c0c4b",
  "cases/74.json":
    "45aa8ce3bff1f7e8935d3972c48e01de9dfc585c4aa0026bf38e29680ae06dde",
  "cases/75.json":
    "987a1ac69b869f99a8ba78a4abec0a1b03502ea0acaf5e53781e4e5d1ca887d4",
  "cases/76.json":
    "646428f1f2dd0cf9bbe70e1186b1107a6598293190d04c5bd3b52b877922888a",
  "cases/77.json":
    "f727b6527115b7f6a6360a9405a37ddb5580f681cd38fefc6929a6211c6256f3",
  "cases/78.json":
    "a762abde95ad9fa25899a74ff1b7a0b5d354bb3d7357308d8aa608d0dbc0d976",
  "cases/79.json":
    "b3e8f7ecc1cb6dc0416be9bbf0fc48a2f0afcd08ef169c0c99e9eaccc60481e4",
  "cases/8.json":
    "14d4357c33a4de828a0a3a8071221fa00cf17e580fe19abad52103e271c42dd0",
  "cases/80.json":
    "e87f7d27706a684d781e8dca0f8ca38dba3b153c62c1d8fc216006566c4b266b",
  "cases/81.json":
    "8bc87dad2263c3572d4312b613388dff064fe442893a14a3d1f1ed1f738c91f4",
  "cases/82.json":
    "59815a7b52cf99ec7f610596084d6808a8c35e696e8376ad468c039e9017b960",
  "cases/83.json":
    "38307775600882a8b0487c1c3ee524306e63d60fbec51f3485d7c73b5c7c45ac",
  "cases/84.json":
    "7e4e22c17479ad4609e3f3eff23de3c514a5ddd031d8d2e461d071a44795e004",
  "cases/85.json":
    "8afebcc22cee0295d080d8df4ad805b28ced183999f560389c4f486746f83f36",
  "cases/86.json":
    "3a4eb516ca92ed40412bde6200c7aeaf663992c5ce3fdea7496f26d253626c05",
  "cases/87.json":
    "48fbc0e09eed426cef188e044a68c8b025255fef580de0b06ae0f436cd5eeb41",
  "cases/88.json":
    "eba9b5f4b5a1a90f9da2140aca9578f185e7e24601282564aecc0ef16c96584b",
  "cases/89.json":
    "45de4aa4fc59198cf64430dad149c48ba7d46dc15aaf90bc3b1979214784b922",
  "cases/9.json":
    "711c559160515b981fa6b8f9168ffcd25542349f3f179e60ab5b714e2efa6096",
  "cases/90.json":
    "a428aaec21dfa61057ebc6927721bfb2c383f3d802885b8d71d9af180fa2f91d",
  "cases/91.json":
    "f2e998ec836c3de05de8bafa99a9c004d66ed3004d780ae21d4611594f0f09d2",
  "cases/92.json":
    "a77c8e9e30c9599653e64d511218d3d9c75117c9746edb8d41b48158a8fa2a36",
  "cases/93.json":
    "eae4eb1a1627ef50700dcd1a8a5537b5b9f044a18d39595a41b098332f1fc459",
  "cases/94.json":
    "c35ce9e89ab92ffd4e76020f928649056a0e3e7518938df20c7f4b5ff4686acc",
  "cases/95.json":
    "c9388288dfa71b0d591dc99ae347b1b0a33015f6a1b365400432ae7675d8fc43",
  "cases/96.json":
    "e667694eb3ada5c9e91a5ce3c4ee9f5627aacd429219a7359797f1542f3cff50",
  "cases/97.json":
    "3d69b78117e7be77f15860d519c978f5e1e28b3554b88d96da16fb2a5e5442f7",
  "cases/98.json":
    "c40e282e7e59a52d3efeb9f630ed405d2c2861d67c68c965c7d78a484f7291d7",
  "cases/99.json":
    "72c8826accb4bd34975e40af27cb6522bb0db90a7f210ee89118b93a82eb9bdd",
  "index.json":
    "91606f6d9b2864e9fd2e8118d5ea9264094c13578baab8292ab340ad5fefbf8b",
};
const motion = matchMedia("(prefers-reduced-motion: reduce)"),
  notes = new Map(),
  undoNotes = new Map();
let ready = false,
  indexEpoch = 0;
let index,
  run,
  arm = 0,
  frame = 0,
  node = 0,
  anchor = 0.9,
  timer = null,
  request = 0,
  wanted = 2;
const cache = new Map(),
  fmt = (v, d = 4) => Number(v).toFixed(d),
  signed = (v) => (v >= 0 ? "+" : "") + fmt(v),
  noteKey = () => `signal-clock-note-${run.id}`;
function stop() {
  $("update-result").setAttribute("aria-live", "polite");
  clearInterval(timer);
  timer = null;
  $("play").textContent = "Play 12-second replay";
}
function scrollDesk() {
  $("desk").scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  });
}
async function evidence(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error("Saved evidence unavailable");
  const bytes = await response.arrayBuffer();
  const digest = [
    ...new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)),
  ]
    .map((x) => x.toString(16).padStart(2, "0"))
    .join("");
  if (digest !== evidenceHashes[path])
    throw new Error("Saved evidence changed");
  return JSON.parse(new TextDecoder().decode(bytes));
}
function setReady(value) {
  ready = value;
  for (const id of [
    "json-export",
    "csv-export",
    "play",
    "back-step",
    "next-step",
    "reset",
    "note",
    "clear-note",
    "undo-note",
  ])
    $(id).disabled = !value;
}
function syncURL() {
  if (!ready) return;
  const params = new URLSearchParams({
    run: String(run.id + 1),
    arm: String(arm),
    step: String(run.steps[frame]),
    node: String(node),
    anchor: String(anchor),
  });
  for (const id of ["cadence", "topology", "search"])
    if ($(id).value && $(id).value !== "all") params.set(id, $(id).value);
  history.replaceState(null, "", location.pathname + "?" + params);
}
function restoreNote() {
  if (!notes.has(run.id)) {
    let text = "";
    try {
      text = localStorage.getItem(noteKey()) || "";
    } catch {}
    notes.set(run.id, text);
  }
  $("note").value = notes.get(run.id);
  $("undo-note").hidden = !undoNotes.has(run.id);
  $("note-status").textContent = "";
}
function storeNote() {
  notes.set(run.id, $("note").value);
  try {
    localStorage.setItem(noteKey(), $("note").value);
    $("note-status").textContent = "Note saved on this device.";
  } catch {
    $("note-status").textContent =
      "Storage unavailable; this tab keeps your note. Export it to retain a copy.";
  }
}
function options() {
  if (!index) return;
  const B = $("cadence").value,
    topology = $("topology").value,
    q = $("search").value.toLowerCase().trim();
  const selected = index.cases.filter(
    (c) =>
      (B === "all" || String(c.B) === B) &&
      (topology === "all" || c.topology === topology) &&
      `run ${c.id + 1} seed ${c.seed} ${c.topology} b ${c.B}`.includes(q),
  );
  $("case").replaceChildren(
    ...selected.map(
      (c) =>
        new Option(
          `Run ${c.id + 1} · seed ${c.seed} · B ${c.B} · ${c.topology}`,
          c.id,
        ),
    ),
  );
  if (!selected.length) {
    request++;
    stop();
    setReady(false);
    $("run-body").hidden = true;
    $("run-state").textContent =
      "No saved runs match. Clear the search or change the filters.";
    return;
  }
  const id = selected.some((c) => c.id === wanted) ? wanted : selected[0].id;
  if (ready && run.id === id) {
    $("case").value = id;
    syncURL();
    return;
  }
  choose(id);
}
async function choose(id, restore = null, focus = false) {
  stop();
  const target = Number(id);
  if (!index.cases.some((c) => c.id === target)) return;
  const retained =
    restore || (run?.id === target ? { arm, frame, node, anchor } : null);
  wanted = target;
  $("case").value = target;
  setReady(false);
  $("run-body").hidden = true;
  $("run-state").textContent = "Loading the saved trace…";
  const token = ++request;
  try {
    if (!cache.has(target)) {
      const loaded = await evidence(`cases/${target}.json`);
      if (
        loaded.id !== target ||
        loaded.arms?.length !== 5 ||
        loaded.steps?.length !== 121
      )
        throw new Error();
      cache.set(target, loaded);
    }
    if (token !== request) return;
    run = cache.get(target);
    arm = retained?.arm ?? 0;
    frame = retained?.frame ?? 0;
    node = retained?.node ?? 0;
    anchor = retained?.anchor ?? run.arms[arm].lambda[frame];
    $("run-state").replaceChildren();
    $("run-body").hidden = false;
    restoreNote();
    setReady(true);
    render();
    if (focus) $("case-caption").focus({ preventScroll: true });
  } catch {
    if (token !== request) return;
    $("run-state").textContent =
      "The saved case could not be loaded or verified. ";
    const b = document.createElement("button");
    b.textContent = "Retry loading run";
    b.onclick = () => choose(target, retained, true);
    $("run-state").append(b);
  }
}
function openDesk() {
  if (!index) return;
  $("desk").hidden = false;
  options();
  $("desk").focus({ preventScroll: true });
  scrollDesk();
}
function setFrame(value) {
  if (!ready) return;
  stop();
  frame = Number(value) / 10;
  anchor = run.arms[arm].lambda[frame];
  render();
}
function render() {
  if (!ready) return;
  const colors = document.body.classList.contains("dark")
    ? ["#a5c8ef", "#f3c27d", "#d0b3e8", "#a3d6b7", "#f3b1a5", "#b9cbd4"]
    : lightColors;
  const saved = run.arms[arm],
    step = run.steps[frame],
    stats = frameStats(run, arm, frame);
  $("case-caption").textContent =
    `Run ${run.id + 1} / seed ${run.seed} / mean refresh interval B = ${run.B} / ${run.topology === "ring" ? "directed ring" : "bidirectional path"} · authored scalar-state simulation`;
  $("time").value = step;
  $("time-output").textContent = `Step ${step}`;
  $("elapsed").textContent = step;
  $("fresh-count").textContent = run.fresh_counts[frame];
  for (const b of document.querySelectorAll("[data-arm]"))
    b.setAttribute("aria-pressed", String(Number(b.dataset.arm) === arm));
  $("spread").textContent = fmt(stats.spread);
  $("deviation").textContent = fmt(stats.deviation);
  const position = (i) => [100 + (i % 3) * 200, 100 + Math.floor(i / 3) * 100],
    beta = betaAt(run, arm, frame);
  const lines = run.links
    .map(([receiver, sender], k) => {
      const from =
          sender < 6 ? position(sender) : [sender === 6 ? 200 : 400, 22],
        to = position(receiver),
        chosen = receiver === node;
      return `<path class="link ${chosen ? (beta[k] >= 0 ? "accepted" : "rejected") : ""}" d="M${from[0]} ${from[1]}L${to[0]} ${to[1]}"/>`;
    })
    .join("");
  $("network").innerHTML =
    `<svg viewBox="0 0 600 240" aria-hidden="true">${lines}${[0, 1, 2, 3, 4, 5]
      .map((i) => {
        const [x, y] = position(i);
        return `<circle class="node ${i === node ? "chosen" : ""}" cx="${x}" cy="${y}" r="25"/><text class="${i === node ? "chosen-label" : ""}" x="${x}" y="${y + 8}" text-anchor="middle">${i + 1}</text>`;
      })
      .join(
        "",
      )}<rect class="malicious" x="178" y="1" width="44" height="42"/><text x="200" y="29" text-anchor="middle">M1</text><rect class="malicious" x="378" y="1" width="44" height="42"/><text x="400" y="29" text-anchor="middle">M2</text></svg><div class="node-buttons">${saved.states[frame].map((v, i) => `<button type="button" data-node="${i}" aria-pressed="${i === node}" aria-description="Robot ${i + 1}, value ${fmt(v)}">R${i + 1} <strong>${fmt(v, 2)}</strong></button>`).join("")}</div>`;
  for (const b of document.querySelectorAll("[data-node]"))
    b.onclick = () => {
      stop();
      node = Number(b.dataset.node);
      anchor = saved.lambda[frame];
      render();
    };
  const x = (t) => 48 + (t / 1200) * 610,
    y = (v) => 224 - (v / 40) * 190;
  const paths = saved.states[0]
    .map(
      (_, i) =>
        `<polyline points="${saved.states.map((values, f) => `${x(run.steps[f])},${y(values[i])}`).join(" ")}" fill="none" stroke="${colors[i]}" stroke-width="${i === node ? 2.8 : 1.3}"/>`,
    )
    .join("");
  $("trajectory").innerHTML =
    `<title>Six saved state trajectories for ${arms[arm]}</title><desc>Nominal target5; displayed frame step${step}; current spread${fmt(stats.spread)}, maximum target deviation${fmt(stats.deviation)}.</desc>${[0, 5, 20, 40].map((v) => `<path d="M48 ${y(v)}H658" stroke="${v === 5 ? "var(--good)" : "var(--line)"}" stroke-dasharray="${v === 5 ? "6 4" : "0"}"/><text x="35" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join("")}${[0, 400, 800, 1200].map((t) => `<text x="${x(t)}" y="249" text-anchor="middle">${t}</text>`).join("")}${paths}<path d="M${x(step)} 25V226" stroke="var(--ink)" stroke-dasharray="3 3"/>`;
  $("robot-legend").innerHTML = colors
    .map((c, i) => `<span style="--node-color:${c}">R${i + 1}</span>`)
    .join("");
  $("clock-note").textContent =
    step === 1200
      ? "Final recorded state. No new trust observation or next update is available at this frame."
      : `Round ${step}: ${run.fresh_flags[step] ? "a fresh observation arrived" : "the previous observation was repeated"}. ${arm < 3 ? "This arm accumulates the tag on every round." : "This arm accumulates only fresh tags."} The target line is 5.`;
  $("metric-rows").innerHTML = run.arms
    .map(
      (a, k) =>
        `<tr><td>${arms[k]}${k === arm ? " · selected" : ""}</td><td>${fmt(a.final_deviation)}</td><td>${fmt(a.final_range)}</td><td>${a.agreement_time === null ? "Not reached by 1200" : a.agreement_time}</td></tr>`,
    )
    .join("");
  $("extra-metrics").innerHTML = run.arms
    .map(
      (a, k) =>
        `<div class="extra-row"><span>${arms[k]} · mean trajectory error</span><strong>${fmt(a.trajectory_mean_absolute_error)}</strong></div>`,
    )
    .join("");
  $("suffix-note").textContent =
    `Selected arm: last observed classification error ${saved.last_observed_error_round === null ? "none" : `round ${saved.last_observed_error_round}`}. This is retrospective within the recorded horizon, not a certificate of future detection.`;
  renderUpdate();
  syncURL();
}
function renderUpdate() {
  if (!ready) return;
  $("node-title").textContent = `Node ${node + 1} · ${arms[arm]}`;
  const terminal = frame === 120;
  $("anchor").disabled = terminal;
  $("restore-anchor").disabled = terminal;
  if (terminal) {
    $("anchor-output").textContent = "No next step";
    $("incoming").textContent =
      "Choose an earlier frame to calculate an update.";
    $("update-result").textContent = "The saved trace ends here.";
    return;
  }
  $("anchor").value = anchor;
  $("anchor-output").textContent = fmt(anchor, 6);
  const result = updateNode(run, arm, frame, node, anchor),
    custom = Math.abs(anchor - run.arms[arm].lambda[frame]) > 1e-12;
  $("incoming").innerHTML =
    `<div class="incoming-row"><span>Self R${node + 1} · included</span><strong>${fmt(result.current)}</strong></div>` +
    result.incoming
      .map(
        (v) =>
          `<div class="incoming-row ${v.trusted ? "" : "rejected"}"><span>${v.sender < 6 ? `R${v.sender + 1}` : `M${v.sender - 5}`} · ${v.trusted ? "accepted" : "rejected"}<br>trust sum ${fmt(v.beta)}</span><strong>${fmt(v.value)}</strong></div>`,
      )
      .join("");
  $("update-result").textContent =
    `${custom ? "Your calculation" : "Saved-weight calculation"}: next value ${fmt(result.next, 6)}. Saved actual next value ${fmt(run.arms[arm].next_states[frame][node], 6)}. Only one update is calculated.`;
}
function conditions() {
  $("condition-controls").replaceChildren(
    ...index.conditions.map((c) => {
      const b = document.createElement("button");
      b.type = "button";
      const delta =
        c.arms[4].mean_final_deviation - c.arms[3].mean_final_deviation;
      b.innerHTML = `<strong>B = ${c.B} / ${c.topology}</strong><span>Mean E − D: ${signed(delta)}</span><span>${c.arms[4].agreement_censored}/32 fresh/unique agreement times censored</span>`;
      b.onclick = () => {
        $("cadence").value = c.B;
        $("topology").value = c.topology;
        $("search").value = "";
        $("desk").hidden = false;
        options();
        scrollDesk();
      };
      return b;
    }),
  );
  $("conditions").hidden = false;
}
function download(filename, body, type) {
  if (!ready) return;
  const url = URL.createObjectURL(new Blob([body], { type })),
    a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  $("note-status").textContent = "Export prepared for download.";
}
$("open-desk").onclick = openDesk;
$("close-desk").onclick = () => {
  stop();
  $("desk").hidden = true;
  $("open-desk").focus();
};
$("cadence").onchange = options;
$("topology").onchange = options;
$("search").oninput = options;
$("case").onchange = () => choose($("case").value);
for (const b of document.querySelectorAll("[data-arm]"))
  b.onclick = () => {
    if (!ready) return;
    stop();
    arm = Number(b.dataset.arm);
    anchor = run.arms[arm].lambda[frame];
    render();
  };
$("time").oninput = () => setFrame($("time").value);
$("back-step").onclick = () => setFrame(Math.max(0, run.steps[frame] - 10));
$("next-step").onclick = () => setFrame(Math.min(1200, run.steps[frame] + 10));
$("reset").onclick = () => setFrame(0);
$("play").onclick = () => {
  if (!ready) return;
  if (timer) {
    stop();
    return;
  }
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setFrame(frame === 120 ? 0 : run.steps[frame] + 10);
    return;
  }
  frame = 0;
  anchor = run.arms[arm].lambda[0];
  render();
  $("play").textContent = "Pause replay";
  $("update-result").setAttribute("aria-live", "off");
  timer = setInterval(() => {
    frame++;
    anchor = run.arms[arm].lambda[frame];
    render();
    if (frame === 120) stop();
  }, 100);
};
new IntersectionObserver(
  (entries) => {
    if (!entries[0].isIntersecting) stop();
  },
  { threshold: 0 },
).observe($("network"));
document.addEventListener("visibilitychange", () => {
  if (document.hidden) stop();
});
$("anchor").oninput = () => {
  if (!ready) return;
  stop();
  anchor = Number($("anchor").value);
  renderUpdate();
  syncURL();
};
$("restore-anchor").onclick = () => {
  if (!ready) return;
  stop();
  anchor = run.arms[arm].lambda[frame];
  renderUpdate();
  syncURL();
};
motion.addEventListener("change", (e) => {
  if (e.matches) stop();
});
$("note").onfocus = stop;
$("note").oninput = () => {
  if (ready) storeNote();
};
$("clear-note").onclick = () => {
  if (!ready) return;
  undoNotes.set(run.id, $("note").value);
  $("note").value = "";
  storeNote();
  $("undo-note").hidden = false;
  $("note-status").textContent =
    "Note cleared. Undo is available for this run.";
};
$("undo-note").onclick = () => {
  if (!ready || !undoNotes.has(run.id)) return;
  $("note").value = undoNotes.get(run.id);
  undoNotes.delete(run.id);
  storeNote();
  $("undo-note").hidden = true;
};
$("json-export").onclick = () => {
  if (!ready) return;
  download(
    `signal-clock-run-${run.id + 1}.json`,
    JSON.stringify(
      {
        project: "Signal Clock",
        paper: index.paper,
        protocol_commit: index.protocol_commit,
        assumptions: index.assumptions,
        saved_case: run,
        selection: { arm, frame, step: run.steps[frame], node },
        note: $("note").value,
        user_one_step_calculation:
          frame === 120 ? null : updateNode(run, arm, frame, node, anchor),
      },
      null,
      2,
    ),
    "application/json",
  );
};
$("csv-export").onclick = () => {
  if (!ready) return;
  const rows = [
    ["run", "arm", "step", "robot", "saved_value", "nominal_target"],
  ];
  run.arms.forEach((a) =>
    a.states.forEach((values, f) =>
      values.forEach((v, i) =>
        rows.push([run.id + 1, a.arm, run.steps[f], i + 1, v, run.nominal]),
      ),
    ),
  );
  download(
    `signal-clock-run-${run.id + 1}.csv`,
    rows.map((r) => r.join(",")).join("\n") + "\n",
    "text/csv",
  );
};
$("theme").onclick = () => {
  const dark = document.body.classList.toggle("dark");
  $("theme").textContent = dark ? "Light view" : "Dark view";
  $("theme").setAttribute("aria-pressed", String(dark));
  if (ready) render();
};
async function loadIndex() {
  const epoch = ++indexEpoch;
  request++;
  stop();
  setReady(false);
  index = null;
  $("run-body").hidden = true;
  $("conditions").hidden = true;
  $("open-desk").disabled = true;
  $("catalog-state").textContent = "Loading the saved run index…";
  try {
    const loaded = await evidence("index.json");
    if (loaded.cases?.length !== 192) throw new Error();
    if (epoch !== indexEpoch) return;
    index = loaded;
    $("catalog-state").textContent = "Saved evidence index verified.";
    $("open-desk").disabled = false;
    conditions();
    const params = new URLSearchParams(location.search);
    const integer = (key, low, high, fallback) => {
      const v = Number(params.get(key));
      return params.has(key) && Number.isInteger(v) && v >= low && v <= high
        ? v
        : fallback;
    };
    for (const key of ["cadence", "topology"]) {
      const v = params.get(key);
      if ([...$(key).options].some((o) => o.value === v)) $(key).value = v;
    }
    $("search").value = params.get("search") || "";
    wanted = integer("run", 1, 192, 3) - 1;
    if (params.has("run")) {
      $("desk").hidden = false;
      options();
      const selected = Number($("case").value),
        target = selected;
      if ($("case").options.length) {
        const chosenArm = integer("arm", 0, 4, 0),
          step = integer("step", 0, 1200, 0),
          frameValue = step % 10 === 0 ? step / 10 : 0;
        const weight = Number(params.get("anchor"));
        choose(target, {
          arm: chosenArm,
          frame: frameValue,
          node: integer("node", 0, 5, 0),
          anchor:
            params.has("anchor") &&
            Number.isFinite(weight) &&
            weight >= 0 &&
            weight <= 1
              ? weight
              : null,
        });
      }
    }
  } catch {
    if (epoch !== indexEpoch) return;
    $("catalog-state").textContent =
      "The saved run index could not be loaded or verified. ";
    const b = document.createElement("button");
    b.textContent = "Retry loading index";
    b.onclick = loadIndex;
    $("catalog-state").append(b);
  }
}
let exampleWidth = 0;
function renderExample() {
  const svg = document.querySelector(".hero-figure svg"),
    width = Math.max(1, svg.clientWidth),
    h = 180;
  if (width === exampleWidth) return;
  exampleWidth = width;
  svg.setAttribute("viewBox", `0 0 ${width} ${h}`);
  const left = 24,
    right = width - 24,
    x = (v) => left + (v / 40) * (right - left);
  svg.innerHTML = `<title id="example-title">Saved run 3: agreement near 39.918, target 5</title><desc id="example-desc">Wall/repeated control at step1200. Dots offset vertically to show all six states; position is a value, not a physical robot location.</desc><path class="axis" d="M${left} 85H${right}"/><path class="target" d="M${x(5)} 50V132"/><text x="${x(5)}" y="158" text-anchor="middle">Target 5</text><text x="${right}" y="26" text-anchor="end">All six ≈39.918</text>${Array.from({ length: 6 }, (_, i) => `<circle class="example-dot" cx="${x(39.918)}" cy="${55 + i * 12}" r="4"/>`).join("")}<text x="${left}" y="108">0</text><text x="${right}" y="158" text-anchor="end">40</text>`;
}
new ResizeObserver(() => requestAnimationFrame(renderExample)).observe(
  document.querySelector(".hero-figure"),
);
setReady(false);
loadIndex();
