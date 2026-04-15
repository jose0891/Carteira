// Crypto data - 300 cryptocurrencies
const CRYPTOS = {
    btc: { name: 'Bitcoin', symbol: 'BTC', color: '#F7931A', icon: '₿' },
    eth: { name: 'Ethereum', symbol: 'ETH', color: '#627EEA', icon: 'Ξ' },
    usdt: { name: 'Tether', symbol: 'USDT', color: '#26A17B', icon: '₮' },
    bnb: { name: 'BNB', symbol: 'BNB', color: '#F3BA2F', icon: 'B' },
    sol: { name: 'Solana', symbol: 'SOL', color: '#9945FF', icon: 'S' },
    xrp: { name: 'Ripple', symbol: 'XRP', color: '#23292F', icon: 'X' },
    usdc: { name: 'USD Coin', symbol: 'USDC', color: '#2775CA', icon: '$' },
    ada: { name: 'Cardano', symbol: 'ADA', color: '#0033AD', icon: 'A' },
    doge: { name: 'Dogecoin', symbol: 'DOGE', color: '#C3A634', icon: 'Ð' },
    dot: { name: 'Polkadot', symbol: 'DOT', color: '#E6007A', icon: '●' },
    matic: { name: 'Polygon', symbol: 'MATIC', color: '#8247E5', icon: 'M' },
    avax: { name: 'Avalanche', symbol: 'AVAX', color: '#E84142', icon: 'A' },
    link: { name: 'Chainlink', symbol: 'LINK', color: '#2A5ADA', icon: '⬡' },
    ltc: { name: 'Litecoin', symbol: 'LTC', color: '#BFBBBB', icon: 'Ł' },
    trx: { name: 'TRON', symbol: 'TRX', color: '#FF0013', icon: 'T' },
    xlm: { name: 'Stellar', symbol: 'XLM', color: '#14F195', icon: '★' },
    uni: { name: 'Uniswap', symbol: 'UNI', color: '#FF007A', icon: 'U' },
    aave: { name: 'Aave', symbol: 'AAVE', color: '#B6509E', icon: 'α' },
    atom: { name: 'Cosmos', symbol: 'ATOM', color: '#16F784', icon: 'C' },
    near: { name: 'NEAR Protocol', symbol: 'NEAR', color: '#000000', icon: 'N' },
    ftm: { name: 'Fantom', symbol: 'FTM', color: '#13B0F5', icon: 'F' },
    op: { name: 'Optimism', symbol: 'OP', color: '#FF0420', icon: 'O' },
    arb: { name: 'Arbitrum', symbol: 'ARB', color: '#28A0F0', icon: 'Λ' },
    sui: { name: 'Sui', symbol: 'SUI', color: '#6fbcf0', icon: '◆' },
    aptos: { name: 'Aptos', symbol: 'APT', color: '#000000', icon: '◲' },
    blur: { name: 'Blur', symbol: 'BLUR', color: '#FFDE59', icon: '◎' },
    zk: { name: 'zkSync', symbol: 'ZK', color: '#4E529A', icon: 'Z' },
    lin: { name: 'Linear', symbol: 'LINA', color: '#0066FF', icon: 'L' },
    gmx: { name: 'GMX', symbol: 'GMX', color: '#0066FF', icon: 'G' },
    perp: { name: 'Perpetual', symbol: 'PERP', color: '#11152D', icon: 'P' },
    gal: { name: 'Galxe', symbol: 'GAL', color: '#0066FF', icon: 'G' },
    arpa: { name: 'ARPA Chain', symbol: 'ARPA', color: '#FF6B6B', icon: 'A' },
    dydx: { name: 'dYdX', symbol: 'DYDX', color: '#1C293B', icon: 'D' },
    osmo: { name: 'Osmosis', symbol: 'OSMO', color: '#FF0420', icon: 'O' },
    scrt: { name: 'Secret', symbol: 'SCRT', color: '#000000', icon: 'S' },
    juno: { name: 'Juno', symbol: 'JUNO', color: '#FC6D26', icon: 'J' },
    evmos: { name: 'Evmos', symbol: 'EVMOS', color: '#FF0420', icon: 'E' },
    inj: { name: 'Injective', symbol: 'INJ', color: '#00D084', icon: 'I' },
    kava: { name: 'Kava', symbol: 'KAVA', color: '#FF564A', icon: 'K' },
    akash: { name: 'Akash', symbol: 'AKT', color: '#FF0420', icon: 'A' },
    strd: { name: 'Stride', symbol: 'STRD', color: '#00D084', icon: 'S' },
    qck: { name: 'Quicksilver', symbol: 'QCK', color: '#1CCCFF', icon: 'Q' },
    fxs: { name: 'Frax Share', symbol: 'FXS', color: '#000000', icon: 'F' },
    crv: { name: 'Curve', symbol: 'CRV', color: '#FA7921', icon: 'C' },
    ldo: { name: 'Lido', symbol: 'LDO', color: '#00A3FF', icon: 'L' },
    stg: { name: 'Stargate', symbol: 'STG', color: '#0B0E11', icon: 'S' },
    gns: { name: 'Gains Network', symbol: 'GNS', color: '#4169E1', icon: 'G' },
    rdnt: { name: 'Radiant', symbol: 'RDNT', color: '#00D084', icon: 'R' },
    mnt: { name: 'Mantle', symbol: 'MNT', color: '#000000', icon: 'M' },
    sei: { name: 'Sei', symbol: 'SEI', color: '#00D084', icon: 'S' },
    ckb: { name: 'Nervos', symbol: 'CKB', color: '#31B6A8', icon: 'C' },
    cfx: { name: 'Conflux', symbol: 'CFX', color: '#97CD3D', icon: 'C' },
    fil: { name: 'Filecoin', symbol: 'FIL', color: '#0090FF', icon: 'F' },
    icp: { name: 'Internet Computer', symbol: 'ICP', color: '#29ABE2', icon: 'I' },
    hbar: { name: 'Hedera', symbol: 'HBAR', color: '#000000', icon: 'H' },
    algo: { name: 'Algorand', symbol: 'ALGO', color: '#000000', icon: 'A' },
    one: { name: 'Harmony', symbol: 'ONE', color: '#00AEE9', icon: '1' },
    glmr: { name: 'Moonbeam', symbol: 'GLMR', color: '#53CBC6', icon: 'G' },
    movr: { name: 'Moonriver', symbol: 'MOVR', color: '#53CBC6', icon: 'M' },
    aurora: { name: 'Aurora', symbol: 'AURORA', color: '#00D084', icon: 'A' },
    rose: { name: 'Oasis', symbol: 'ROSE', color: '#04C39A', icon: 'R' },
    lpt: { name: 'Livepeer', symbol: 'LPT', color: '#00D084', icon: 'L' },
    rpl: { name: 'Rocket Pool', symbol: 'RPL', color: '#EB6E3E', icon: 'R' },
    cvx: { name: 'Convex', symbol: 'CVX', color: '#000000', icon: 'C' },
    bal: { name: 'Balancer', symbol: 'BAL', color: '#1D1F29', icon: 'B' },
    aura: { name: 'Aura', symbol: 'AURA', color: '#00D084', icon: 'A' },
    beacon: { name: 'Beacon', symbol: 'BCN', color: '#1E1E2E', icon: 'B' },
    pendle: { name: 'Pendle', symbol: 'PENDLE', color: '#0F0F23', icon: 'P' },
    sy: { name: 'Sympify', symbol: 'SY', color: '#00D084', icon: 'S' },
    pt: { name: 'Plutus', symbol: 'PT', color: '#6B7280', icon: 'P' },
    mkr: { name: 'Maker', symbol: 'MKR', color: '#623FE4', icon: 'M' },
    dai: { name: 'Dai', symbol: 'DAI', color: '#F4D03F', icon: 'D' },
    sai: { name: 'SAI', symbol: 'SAI', color: '#F4D03F', icon: 'S' },
    busd: { name: 'Binance USD', symbol: 'BUSD', color: '#F3BA2F', icon: 'B' },
    frax: { name: 'Frax', symbol: 'FRAX', color: '#000000', icon: 'F' },
    lusd: { name: 'LUSD', symbol: 'LUSD', color: '#745DDF', icon: 'L' },
    tusd: { name: 'TrueUSD', symbol: 'TUSD', color: '#26A17B', icon: 'T' },
    usdp: { name: 'Paxos USD', symbol: 'USDP', color: '#00D084', icon: 'U' },
    gusd: { name: 'Gemini USD', symbol: 'GUSD', color: '#00D084', icon: 'G' },
    husd: { name: 'Huobi USD', symbol: 'HUSD', color: '#04C39A', icon: 'H' },
    ust: { name: 'TerraUSD', symbol: 'UST', color: '#04C39A', icon: 'U' },
    amp: { name: 'Ampleforth', symbol: 'AMPL', color: '#00D084', icon: 'A' },
    rai: { name: 'RAI', symbol: 'RAI', color: '#FF3C5A', icon: 'R' },
    susd: { name: 'sUSD', symbol: 'SUSD', color: '#1E1A31', icon: 'S' },
    crvusd: { name: 'crvUSD', symbol: 'CRVUSD', color: '#FA7921', icon: 'C' },
    esd: { name: 'Empty Set Dollar', symbol: 'ESD', color: '#1E3A5F', icon: 'E' },
    xec: { name: 'eCash', symbol: 'XEC', color: '#0066FF', icon: 'X' },
    bch: { name: 'Bitcoin Cash', symbol: 'BCH', color: '#0DBE02', icon: '฿' },
    bsv: { name: 'Bitcoin SV', symbol: 'BSV', color: '#1E5AA0', icon: '฿' },
    eos: { name: 'EOS', symbol: 'EOS', color: '#000000', icon: 'E' },
    tezos: { name: 'Tezos', symbol: 'XTZ', color: '#007EFF', icon: 'T' },
    xtz: { name: 'XTZ', symbol: 'XTZ', color: '#007EFF', icon: 'X' },
    zilch: { name: 'Zilliqa', symbol: 'ZIL', color: '#04C39A', icon: 'Z' },
    neo: { name: 'NEO', symbol: 'NEO', color: '#00D084', icon: 'N' },
    ont: { name: 'Ontology', symbol: 'ONT', color: '#00D084', icon: 'O' },
    stx: { name: 'Stacks', symbol: 'STX', color: '#623FE4', icon: 'S' },
    flow: { name: 'Flow', symbol: 'FLOW', color: '#00FF00', icon: 'F' },
    blok: { name: 'Bloktopia', symbol: 'BLOK', color: '#FFD700', icon: 'B' },
    sand: { name: 'The Sandbox', symbol: 'SAND', color: '#00D084', icon: 'S' },
    mana: { name: 'Decentraland', symbol: 'MANA', color: '#FF2E00', icon: 'M' },
    ens: { name: 'ENS', symbol: 'ENS', color: '#623FE4', icon: 'E' },
    idn: { name: 'Indivisible', symbol: 'IDN', color: '#00D084', icon: 'I' },
    looks: { name: 'LooksRare', symbol: 'LOOKS', color: '#04C39A', icon: 'L' },
    nft: { name: 'NFT Protocol', symbol: 'NFT', color: '#00D084', icon: 'N' },
    x2y2: { name: 'X2Y2', symbol: 'X2Y2', color: '#FFD700', icon: 'X' },
    rarity: { name: 'Rarity', symbol: 'RARITY', color: '#00D084', icon: 'R' },
    rnd: { name: 'Raiden', symbol: 'RND', color: '#623FE4', icon: 'R' },
    spell: { name: 'Spell Token', symbol: 'SPELL', color: '#FF6B00', icon: 'S' },
    gm: { name: 'GME', symbol: 'GME', color: '#00D084', icon: 'G' },
    gods: { name: 'Gods Unchained', symbol: 'GODS', color: '#623FE4', icon: 'G' },
    ilv: { name: 'Illuvium', symbol: 'ILV', color: '#0066FF', icon: 'I' },
    inu: { name: 'Shiba Inu', symbol: 'SHIB', color: '#FF6B35', icon: '犬' },
    kishu: { name: 'Kishu Inu', symbol: 'KISHU', color: '#FF6B35', icon: 'K' },
    floki: { name: 'Floki', symbol: 'FLOKI', color: '#FF6B35', icon: 'F' },
    elon: { name: 'Dogelon Mars', symbol: 'ELON', color: '#FF6B35', icon: 'E' },
    ape: { name: 'ApeCoin', symbol: 'APE', color: '#00D084', icon: 'A' },
    bayc: { name: 'Bored Ape', symbol: 'BAYC', color: '#FFD700', icon: 'B' },
    cool: { name: 'Coolcats', symbol: 'COOL', color: '#00D084', icon: 'C' },
    hoge: { name: 'Hoge Finance', symbol: 'HOGE', color: '#00D084', icon: 'H' },
    safemoon: { name: 'SafeMoon', symbol: 'SAFEMOON', color: '#00D084', icon: 'S' },
    elons: { name: 'ElonSperm', symbol: 'ELONS', color: '#FF6B35', icon: 'E' },
    saitama: { name: 'Saitama', symbol: 'SAITAMA', color: '#00D084', icon: 'S' },
    tsuka: { name: 'Tsukino', symbol: 'TSUKA', color: '#00D084', icon: 'T' },
    akita: { name: 'Akita Inu', symbol: 'AKITA', color: '#00D084', icon: 'A' },
    eth2: { name: 'Ethereum 2.0', symbol: 'ETH2', color: '#627EEA', icon: 'E' },
    btc2: { name: 'Bitcoin 2', symbol: 'BTC2', color: '#F7931A', icon: 'B' },
    bttc: { name: 'BitTorrent', symbol: 'BTTC', color: '#00FF00', icon: 'B' },
    win: { name: 'TRON WIN', symbol: 'WIN', color: '#FF0013', icon: 'W' },
    sun: { name: 'SUN Token', symbol: 'SUN', color: '#FFD700', icon: 'S' },
    jswin: { name: 'JSWin', symbol: 'JSWIN', color: '#00D084', icon: 'J' },
    nft1: { name: 'NFT1', symbol: 'NFT1', color: '#00D084', icon: 'N' },
    web3: { name: 'Web3', symbol: 'WEB3', color: '#0066FF', icon: 'W' },
    defi: { name: 'DeFi', symbol: 'DEFI', color: '#00D084', icon: 'D' },
    meta: { name: 'Meta', symbol: 'META', color: '#0066FF', icon: 'M' },
    ai: { name: 'AI Token', symbol: 'AI', color: '#623FE4', icon: 'A' },
    tech: { name: 'Tech', symbol: 'TECH', color: '#00D084', icon: 'T' },
    gaming: { name: 'Gaming', symbol: 'GMN', color: '#00D084', icon: 'G' },
    privacy: { name: 'Monero', symbol: 'XMR', color: '#FF6600', icon: 'M' },
    zcash: { name: 'Zcash', symbol: 'ZEC', color: '#1A8D4D', icon: 'Z' },
    dash: { name: 'Dash', symbol: 'DASH', color: '#008CE7', icon: 'D' },
    nym: { name: 'Nym', symbol: 'NYM', color: '#00D084', icon: 'N' },
    oxen: { name: 'Oxen', symbol: 'OXEN', color: '#00D084', icon: 'O' },
    verge: { name: 'Verge', symbol: 'XVG', color: '#1E5AA0', icon: 'V' },
    pivx: { name: 'PIVX', symbol: 'PIVX', color: '#47B881', icon: 'P' },
    zcl: { name: 'ZClassic', symbol: 'ZCL', color: '#1A8D4D', icon: 'Z' },
    komodo: { name: 'Komodo', symbol: 'KMD', color: '#FFAB00', icon: 'K' },
    ark: { name: 'ARK', symbol: 'ARK', color: '#ED1C24', icon: 'A' },
    wabi: { name: 'Twa Token', symbol: 'WABI', color: '#00D084', icon: 'W' },
    blc: { name: 'Blacoin', symbol: 'BLC', color: '#1B1B1B', icon: 'B' },
    bcpt: { name: 'BlockMason', symbol: 'BCPT', color: '#00D084', icon: 'B' },
    ela: { name: 'Elastos', symbol: 'ELA', color: '#00D084', icon: 'E' },
    fetch: { name: 'Fetch.ai', symbol: 'FET', color: '#00D084', icon: 'F' },
    agld: { name: 'Adventure Gold', symbol: 'AGLD', color: '#00D084', icon: 'A' },
    gala2: { name: 'Gala Games', symbol: 'GALA', color: '#0066FF', icon: 'G' },
    rvn: { name: 'Ravencoin', symbol: 'RVN', color: '#26A17B', icon: 'R' },
    fork: { name: 'Bitcoin Forks', symbol: 'FORK', color: '#F7931A', icon: 'F' },
    pulse: { name: 'PulseChain', symbol: 'PLS', color: '#FF0000', icon: 'P' },
    hex: { name: 'HEX', symbol: 'HEX', color: '#FF0000', icon: 'H' },
    vita: { name: 'Vita Inu', symbol: 'VITA', color: '#FF6B35', icon: 'V' },
    tlos: { name: 'Telos', symbol: 'TLOS', color: '#00D084', icon: 'T' },
    thor: { name: 'Thor Token', symbol: 'THOR', color: '#FFD700', icon: 'T' },
    luna: { name: 'Luna Classic', symbol: 'LUNC', color: '#04C39A', icon: 'L' },
    terra: { name: 'Terra Luna 2.0', symbol: 'LUNA', color: '#04C39A', icon: 'T' },
    wormhole: { name: 'Wormhole', symbol: 'W', color: '#623FE4', icon: 'W' },
    coti: { name: 'COTI', symbol: 'COTI', color: '#0066FF', icon: 'C' },
    chr: { name: 'Chromia', symbol: 'CHR', color: '#00D084', icon: 'C' },
    iost: { name: 'IOST', symbol: 'IOST', color: '#FF0000', icon: 'I' },
    lamb: { name: 'Lambda', symbol: 'LAMB', color: '#00D084', icon: 'L' },
    vis: { name: 'Visionchain', symbol: 'VIS', color: '#00D084', icon: 'V' },
    mobox: { name: 'MOBOX', symbol: 'MBOX', color: '#623FE4', icon: 'M' },
    mtv: { name: 'Multiversus', symbol: 'MTV', color: '#00D084', icon: 'M' },
    op2: { name: 'OP2 Token', symbol: 'OP2', color: '#FF0420', icon: 'O' },
    arb2: { name: 'ARB2', symbol: 'ARB2', color: '#28A0F0', icon: 'A' },
    gpt: { name: 'GPT Token', symbol: 'GPT', color: '#00D084', icon: 'G' },
    ai2: { name: 'AI2', symbol: 'AI2', color: '#623FE4', icon: 'A' },
    agi: { name: 'SingularityNET', symbol: 'AGI', color: '#623FE4', icon: 'A' },
    render: { name: 'Render', symbol: 'RNDR', color: '#623FE4', icon: 'R' },
    gpu: { name: 'GPU Utility', symbol: 'GPU', color: '#00D084', icon: 'G' },
    io: { name: 'io.net', symbol: 'IO', color: '#0066FF', icon: 'I' },
    ipwe: { name: 'IP Wallet', symbol: 'IPWE', color: '#00D084', icon: 'I' },
    compute: { name: 'Compute', symbol: 'COMPUTE', color: '#00D084', icon: 'C' },
    arkm: { name: 'Arkham', symbol: 'ARKM', color: '#00D084', icon: 'A' },
    glass: { name: 'Glassnode', symbol: 'GLASS', color: '#00D084', icon: 'G' },
    ltv: { name: 'Livepeer V2', symbol: 'LTV', color: '#00D084', icon: 'L' },
    snx: { name: 'Synthetix', symbol: 'SNX', color: '#1E1A31', icon: 'S' },
    kwenta: { name: 'Kwenta', symbol: 'KWENTA', color: '#1E1A31', icon: 'K' },
    perps: { name: 'Perpetual Protocol', symbol: 'PERPS', color: '#11152D', icon: 'P' },
    vela: { name: 'Vela', symbol: 'VELA', color: '#00D084', icon: 'V' },
    gns2: { name: 'Gains V2', symbol: 'GNSV2', color: '#4169E1', icon: 'G' },
    sdk: { name: 'SDK Finance', symbol: 'SDK', color: '#00D084', icon: 'S' },
    arc: { name: 'Arcade', symbol: 'ARC', color: '#00D084', icon: 'A' },
    clv: { name: 'Clover', symbol: 'CLV', color: '#00D084', icon: 'C' },
    dep: { name: 'Depins', symbol: 'DEP', color: '#00D084', icon: 'D' },
    dop: { name: 'Drop', symbol: 'DOP', color: '#00D084', icon: 'D' },
    nxra: { name: 'Nexera', symbol: 'NXRA', color: '#00D084', icon: 'N' },
    ore: { name: 'Ore Protocol', symbol: 'ORE', color: '#FFD700', icon: 'O' },
    wat: { name: 'Watts', symbol: 'WAT', color: '#00D084', icon: 'W' },
    volt: { name: 'Volts', symbol: 'VOLT', color: '#00D084', icon: 'V' },
    lumx: { name: 'Luminex', symbol: 'LUMX', color: '#00D084', icon: 'L' },
    beam: { name: 'Beam', symbol: 'BEAM', color: '#00D084', icon: 'B' },
    xlm3: { name: 'XLM Prime', symbol: 'XLMP', color: '#14F195', icon: 'X' },
    koin: { name: 'Koinos', symbol: 'KOIN', color: '#00D084', icon: 'K' },
    mnt2: { name: 'Mantle V2', symbol: 'MNTV2', color: '#000000', icon: 'M' },
    mint: { name: 'MintDAO', symbol: 'MINT', color: '#00D084', icon: 'M' },
    eno: { name: 'Enoki', symbol: 'ENO', color: '#00D084', icon: 'E' },
    dma: { name: 'Dotmarket', symbol: 'DMA', color: '#00D084', icon: 'D' },
    xai: { name: 'XAI', symbol: 'XAI', color: '#00D084', icon: 'X' },
    arbitrumb: { name: 'Arbitrum Bot', symbol: 'ABOT', color: '#28A0F0', icon: 'A' },
    opbase: { name: 'OP Base', symbol: 'OPBASE', color: '#FF0420', icon: 'O' },
    linea: { name: 'Linea', symbol: 'LINEA', color: '#0066FF', icon: 'L' },
    scroll: { name: 'Scroll', symbol: 'SCROLL', color: '#FFD700', icon: 'S' },
    zora: { name: 'Zora', symbol: 'ZORA', color: '#00D084', icon: 'Z' },
    base: { name: 'Base Coin', symbol: 'BASE', color: '#0052FF', icon: 'B' },
    dna: { name: 'Decentralized DNA', symbol: 'DNA', color: '#00D084', icon: 'D' },
    gene: { name: 'Gene Token', symbol: 'GENE', color: '#00D084', icon: 'G' },
    bio: { name: 'BioToken', symbol: 'BIO', color: '#00D084', icon: 'B' },
    life: { name: 'LifeToken', symbol: 'LIFE', color: '#00D084', icon: 'L' },
    health: { name: 'Health Coin', symbol: 'HEALTH', color: '#00D084', icon: 'H' },
    care: { name: 'Care Token', symbol: 'CARE', color: '#00D084', icon: 'C' },
    well: { name: 'Wellness', symbol: 'WELL', color: '#00D084', icon: 'W' },
    fit: { name: 'FitCoin', symbol: 'FIT', color: '#00D084', icon: 'F' },
    sport: { name: 'SportChain', symbol: 'SPORT', color: '#FF0000', icon: 'S' },
    race: { name: 'RaceToken', symbol: 'RACE', color: '#00D084', icon: 'R' },
    eco: { name: 'EcoCoin', symbol: 'ECO', color: '#00D084', icon: 'E' },
    green: { name: 'Green Energy', symbol: 'GREEN', color: '#00FF00', icon: 'G' },
    clean: { name: 'CleanChain', symbol: 'CLEAN', color: '#00D084', icon: 'C' },
    solar: { name: 'SolarCoin', symbol: 'SLR', color: '#FFD700', icon: 'S' },
    wind: { name: 'WindToken', symbol: 'WIND', color: '#00D084', icon: 'W' },
    water: { name: 'WaterChain', symbol: 'WATER', color: '#0066FF', icon: 'W' },
    earth: { name: 'Earth Token', symbol: 'EARTH', color: '#00D084', icon: 'E' },
    nature: { name: 'Nature Coin', symbol: 'NATURE', color: '#00FF00', icon: 'N' },
    forest: { name: 'ForestChain', symbol: 'FOREST', color: '#228B22', icon: 'F' },
    ocean: { name: 'OceanChain', symbol: 'OCEAN', color: '#0066FF', icon: 'O' },
    sky: { name: 'SkyToken', symbol: 'SKY', color: '#87CEEB', icon: 'S' },
    moon: { name: 'MoonCoin', symbol: 'MOON', color: '#C0C0C0', icon: 'M' },
    star: { name: 'StarChain', symbol: 'STAR', color: '#FFD700', icon: 'S' },
    cosmos2: { name: 'Cosmos II', symbol: 'COSM', color: '#16F784', icon: 'C' },
    galactic: { name: 'Galactic Token', symbol: 'GAL', color: '#0066FF', icon: 'G' },
    space: { name: 'SpaceChain', symbol: 'SPACE', color: '#000000', icon: 'S' },
    quantum: { name: 'Quantum', symbol: 'QTM', color: '#00D084', icon: 'Q' },
    future: { name: 'FutureToken', symbol: 'FUTURE', color: '#623FE4', icon: 'F' },
};

// State
let transactions = [];
let cryptoHoldings = [];
let txId = 0;
let cryptoId = 0;
let monthlyIncome = 0;
let monthlyExpenses = {};
let cryptoPrices = {};

const fmt = (v) => 'R$ ' + Math.abs(v).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function showToast(msg, color) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.style.background = color || '#10b981';
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2000);
}

function showTooltip(e, text) {
    const tooltip = document.getElementById('tooltip');
    tooltip.textContent = text;
    tooltip.style.opacity = '1';
    const rect = e.target.getBoundingClientRect();
    tooltip.style.left = (rect.left + rect.width / 2) + 'px';
    tooltip.style.top = (rect.top - 40) + 'px';
    tooltip.style.transform = 'translateX(-50%)';
}

function hideTooltip() {
    document.getElementById('tooltip').style.opacity = '0';
}

function updateAll() {
    const income = transactions.filter(t => t.amount > 0).reduce((s, t) => s + t.amount, 0);
    const expense = transactions.filter(t => t.amount < 0).reduce((s, t) => s + Math.abs(t.amount), 0);
    const monthlyExpenseTotal = Object.values(monthlyExpenses).reduce((s, v) => s + v, 0);
    const totalIncome = income + monthlyIncome;
    const totalExpense = expense + monthlyExpenseTotal;
    const totalBalance = totalIncome - totalExpense;
    const cryptoTotal = cryptoHoldings.reduce((s, c) => {
        const currentPrice = cryptoPrices[c.coin] || c.price;
        return s + (c.amount * currentPrice);
    }, 0);
    const netWorth = cryptoTotal;

    document.getElementById('incomeDisplay').textContent = fmt(totalIncome);
    document.getElementById('expenseDisplay').textContent = fmt(totalExpense);
    document.getElementById('balanceDisplay').textContent = (totalBalance >= 0 ? '' : '-') + fmt(totalBalance);
    document.getElementById('cryptoDisplay').textContent = fmt(cryptoTotal);
    document.getElementById('netWorthDisplay').textContent = (netWorth >= 0 ? '' : '-') + fmt(netWorth);

    renderCryptoList();
    render3DPie(0, cryptoTotal, cryptoHoldings);
    render3DBar(totalIncome, totalExpense, cryptoHoldings);
}

function renderCryptoList() {
    const ul = document.getElementById('cryptoList');
    const empty = document.getElementById('cryptoEmpty');
    ul.innerHTML = '';
    empty.style.display = cryptoHoldings.length ? 'none' : 'block';
    cryptoHoldings.forEach(c => {
        const info = CRYPTOS[c.coin];
        const currentPrice = cryptoPrices[c.coin] || c.price;
        const investedValue = c.amount * c.price;
        const currentValue = c.amount * currentPrice;
        const gain = currentValue - investedValue;
        const gainPercent = investedValue > 0 ? ((gain / investedValue) * 100).toFixed(1) : '0.0';
        const isGain = gain >= 0;
        
        const li = document.createElement('li');
        li.className = 'list-item flex items-center justify-between p-2.5 rounded-xl bg-white/5 border border-white/5 animate-in cursor-pointer hover:bg-white/10 transition-colors';
        li.innerHTML = `
            <div class="flex items-center gap-3 flex-1">
                <div class="crypto-icon" style="background:${info.color};font-size:14px;">${info.icon}</div>
                <div>
                    <span class="text-white text-sm font-500">${info.name}</span>
                    <span class="text-gray-500 text-xs block">${c.amount} ${info.symbol}</span>
                    <span class="text-gray-600 text-xs block">Compra: ${fmt(c.price)}</span>
                </div>
            </div>
            <div class="flex items-center gap-3">
                <div class="text-right">
                    <span class="mono text-xs font-600 text-amber-400 block">${fmt(currentValue)}</span>
                    <span class="mono text-xs font-500 ${isGain ? 'text-emerald-400' : 'text-red-400'} block">
                        ${isGain ? '+' : ''}${fmt(gain)} (${isGain ? '+' : ''}${gainPercent}%)
                    </span>
                </div>
                <button class="delete-btn text-gray-600 hover:text-red-400 transition-colors">
                    <i data-lucide="x" style="width:14px;height:14px;"></i>
                </button>
            </div>`;
        
        li.addEventListener('click', (e) => {
            if (e.target.closest('.delete-btn')) {
                e.stopPropagation();
                cryptoHoldings = cryptoHoldings.filter(holding => holding.id !== c.id);
                updateAll();
                showToast(`✓ ${info.name} removido!`, '#ef4444');
            } else {
                openCryptoModal(c);
            }
        });
        
        ul.appendChild(li);
    });
    lucide.createIcons();
}

function openCryptoModal(crypto) {
    const info = CRYPTOS[crypto.coin];
    const currentPrice = cryptoPrices[crypto.coin] || crypto.price;
    const investedValue = crypto.amount * crypto.price;
    const currentValue = crypto.amount * currentPrice;
    const gain = currentValue - investedValue;
    const gainPercent = ((gain / investedValue) * 100).toFixed(1);
    const isGain = gain >= 0;

    document.getElementById('modalCryptoIcon').style.background = info.color;
    document.getElementById('modalCryptoIcon').textContent = info.icon;
    document.getElementById('modalCryptoName').textContent = info.name;
    document.getElementById('modalCryptoSymbol').textContent = info.symbol;
    document.getElementById('modalTotalAmount').textContent = `${crypto.amount.toFixed(8)} ${info.symbol}`;
    document.getElementById('modalBuyPrice').textContent = fmt(crypto.price);
    document.getElementById('modalCurrentPrice').textContent = fmt(currentPrice);
    document.getElementById('modalInvestedValue').textContent = fmt(investedValue);
    document.getElementById('modalCurrentValue').textContent = fmt(currentValue);
    document.getElementById('modalGainValue').textContent = `${isGain ? '+' : ''}${fmt(gain)}`;
    document.getElementById('modalGainPercent').textContent = `${isGain ? '+' : ''}${gainPercent}%`;
    
    const gainContainer = document.getElementById('modalGainContainer');
    const gainIcon = document.getElementById('modalGainIcon');
    if (isGain) {
        gainContainer.className = 'rounded-2xl p-4 border bg-emerald-900/30 border-emerald-500/20';
        document.getElementById('modalGainValue').className = 'mono text-2xl font-700 mb-1 text-emerald-400';
        document.getElementById('modalGainPercent').className = 'mono text-sm font-500 text-emerald-400';
        gainIcon.setAttribute('data-lucide', 'trending-up');
        gainIcon.style.color = '#10b981';
    } else {
        gainContainer.className = 'rounded-2xl p-4 border bg-red-900/30 border-red-500/20';
        document.getElementById('modalGainValue').className = 'mono text-2xl font-700 mb-1 text-red-400';
        document.getElementById('modalGainPercent').className = 'mono text-sm font-500 text-red-400';
        gainIcon.setAttribute('data-lucide', 'trending-down');
        gainIcon.style.color = '#ef4444';
    }

    document.getElementById('removeModalCrypto').onclick = () => {
        cryptoHoldings = cryptoHoldings.filter(c => c.id !== crypto.id);
        closeCryptoDetailModal();
        updateAll();
        showToast(`✓ ${info.name} removido da carteira!`, '#ef4444');
    };

    const modal = document.getElementById('cryptoModal');
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('opacity-100'), 10);
    modal.classList.remove('pointer-events-none');
    
    lucide.createIcons();
}

function closeCryptoDetailModal() {
    if (document.activeElement) document.activeElement.blur();
    const modal = document.getElementById('cryptoModal');
    modal.classList.remove('opacity-100');
    setTimeout(() => {
        modal.style.display = 'none';
        modal.classList.add('pointer-events-none');
    }, 300);
}

function render3DPie(balance, cryptoTotal, holdings) {
    const container = document.getElementById('chart3dPie');
    if (balance <= 0 && cryptoTotal <= 0) {
        container.innerHTML = '<p class="text-gray-600 text-sm text-center">Adicione transações para ver o gráfico</p>';
        return;
    }

    const slices = [];
    if (balance > 0) slices.push({ label: 'Dinheiro', value: balance, color: '#06b6d4' });
    
    const grouped = {};
    holdings.forEach(h => {
        const currentPrice = cryptoPrices[h.coin] || h.price;
        const val = h.amount * currentPrice;
        if (val > 0) {
            if (!grouped[h.coin]) grouped[h.coin] = { value: 0, info: CRYPTOS[h.coin], amount: 0 };
            grouped[h.coin].value += val;
            grouped[h.coin].amount += h.amount;
        }
    });
    Object.entries(grouped).forEach(([k, v]) => {
        slices.push({ label: v.info.symbol, value: v.value, color: v.info.color, icon: v.info.icon, tooltip: `${v.amount.toFixed(8)} ${v.info.symbol} = ${fmt(v.value)}` });
    });

    if (slices.length === 0) {
        container.innerHTML = '<p class="text-gray-600 text-sm text-center">Adicione valores positivos</p>';
        return;
    }

    const total = slices.reduce((s, sl) => s + sl.value, 0);
    const cx = 110, cy = 100, r = 80;
    let startAngle = -Math.PI / 2;
    
    let svg = `<svg viewBox="0 0 220 240" style="max-width:220px;width:100%;">`;
    
    for (let depth = 12; depth >= 0; depth--) {
        let sa = -Math.PI / 2;
        slices.forEach(sl => {
            const angle = (sl.value / total) * Math.PI * 2;
            const ea = sa + angle;
            const x1 = cx + r * Math.cos(sa), y1 = cy + r * Math.sin(sa) + depth;
            const x2 = cx + r * Math.cos(ea), y2 = cy + r * Math.sin(ea) + depth;
            const large = angle > Math.PI ? 1 : 0;
            if (depth > 0) {
                const darkColor = adjustBrightness(sl.color, -30 - depth * 3);
                svg += `<path d="M${cx},${cy + depth} L${x1},${y1} A${r},${r} 0 ${large} 1 ${x2},${y2} Z" fill="${darkColor}" opacity="0.8"/>`;
            }
            sa = ea;
        });
    }
    
    slices.forEach((sl, idx) => {
        const angle = (sl.value / total) * Math.PI * 2;
        const ea = startAngle + angle;
        const x1 = cx + r * Math.cos(startAngle), y1 = cy + r * Math.sin(startAngle);
        const x2 = cx + r * Math.cos(ea), y2 = cy + r * Math.sin(ea);
        const large = angle > Math.PI ? 1 : 0;
        const midAngle = startAngle + angle / 2;
        
        svg += `<path class="pie-3d-slice" data-idx="${idx}" data-tooltip="${sl.tooltip.replace(/"/g, '&quot;')}" d="M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${large} 1 ${x2},${y2} Z" fill="${sl.color}" stroke="rgba(0,0,0,0.2)" stroke-width="1" style="transform-origin:${cx}px ${cy}px;cursor:pointer;"/>`;
        
        const lx = cx + (r * 0.6) * Math.cos(midAngle);
        const ly = cy + (r * 0.6) * Math.sin(midAngle);
        if (angle > 0.3) {
            svg += `<text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="middle" fill="white" font-size="10" font-weight="700" font-family="Outfit">${sl.label}</text>`;
        }
        startAngle = ea;
    });

    let ly = 210;
    svg += `<text x="10" y="${ly}" fill="#888" font-size="8" font-family="Outfit">`;
    slices.forEach((sl, i) => {
        const pct = ((sl.value / total) * 100).toFixed(1);
        svg += `<tspan x="${i * 70 + 10}" dy="0" fill="${sl.color}">● </tspan><tspan fill="#aaa">${sl.label} ${pct}%</tspan>`;
    });
    svg += `</text></svg>`;
    container.innerHTML = svg;
    
    container.querySelectorAll('.pie-3d-slice').forEach(slice => {
        slice.addEventListener('mouseenter', (e) => showTooltip(e, slice.dataset.tooltip));
        slice.addEventListener('mouseleave', hideTooltip);
    });
}

function adjustBrightness(hex, amt) {
    let r = parseInt(hex.slice(1, 3), 16) + amt;
    let g = parseInt(hex.slice(3, 5), 16) + amt;
    let b = parseInt(hex.slice(5, 7), 16) + amt;
    r = Math.max(0, Math.min(255, r));
    g = Math.max(0, Math.min(255, g));
    b = Math.max(0, Math.min(255, b));
    return `#${r.toString(16).padStart(2,'0')}${g.toString(16).padStart(2,'0')}${b.toString(16).padStart(2,'0')}`;
}

function render3DBar(income, expense, holdings) {
    const container = document.getElementById('chart3dBar');
    if (income === 0 && expense === 0 && holdings.length === 0) {
        container.innerHTML = '<p class="text-gray-600 text-sm text-center mt-16">Adicione transações para ver o gráfico</p>';
        return;
    }

    let bars = [
        { label: 'Receitas', value: income, color: '#10b981', desc: 'Total de receitas mensais' },
        { label: 'Despesas', value: expense, color: '#ef4444', desc: 'Total de despesas mensais' },
    ];

    const grouped = {};
    holdings.forEach(h => {
        const currentPrice = cryptoPrices[h.coin] || h.price;
        const val = h.amount * currentPrice;
        if (val > 0) {
            if (!grouped[h.coin]) grouped[h.coin] = { value: 0, info: CRYPTOS[h.coin] };
            grouped[h.coin].value += val;
        }
    });

    Object.values(grouped).forEach(g => {
        bars.push({ label: g.info.symbol, value: g.value, color: g.info.color, desc: `Valor total em ${g.info.name}` });
    });

    bars = bars.filter(b => b.value > 0);

    if (bars.length === 0) {
        container.innerHTML = '<p class="text-gray-600 text-sm text-center mt-16">Adicione transações para ver o gráfico</p>';
        return;
    }

    const maxVal = Math.max(...bars.map(b => b.value), 1);
    const chartH = 160;
    const barW = 50;
    const gap = 24;
    const totalW = bars.length * barW + (bars.length - 1) * gap;
    const startX = 40;

    let svg = `<svg viewBox="0 0 ${totalW + 80} ${chartH + 60}" style="width:100%;max-width:360px;margin:0 auto;display:block;">`;
    
    svg += `<g transform="skewY(-2)">`;
    
    bars.forEach((bar, i) => {
        const h = (bar.value / maxVal) * chartH;
        const x = startX + i * (barW + gap);
        const y = chartH - h + 10;
        const depth = 14;
        
        const sideColor = adjustBrightness(bar.color, -50);
        svg += `<path d="M${x + barW},${y} L${x + barW + depth},${y - depth} L${x + barW + depth},${chartH + 10 - depth} L${x + barW},${chartH + 10} Z" fill="${sideColor}"/>`;
        
        const topColor = adjustBrightness(bar.color, 30);
        svg += `<path d="M${x},${y} L${x + depth},${y - depth} L${x + barW + depth},${y - depth} L${x + barW},${y} Z" fill="${topColor}"/>`;
        
        const tooltipText = `${bar.label}: ${fmt(bar.value)} - ${bar.desc}`.replace(/"/g, '&quot;');
        svg += `<rect class="bar-3d-rect" x="${x}" y="${y}" width="${barW}" height="${h}" rx="2" fill="${bar.color}" style="cursor:pointer;" data-tooltip="${tooltipText}"/>`;
        
        svg += `<text x="${x + barW / 2}" y="${y - depth - 6}" text-anchor="middle" fill="#ddd" font-size="9" font-family="Space Mono" font-weight="700">${formatShort(bar.value)}</text>`;
        
        svg += `<text x="${x + barW / 2}" y="${chartH + 28}" text-anchor="middle" fill="#999" font-size="9" font-family="Outfit">${bar.label}</text>`;
    });
    
    svg += `</g></svg>`;
    container.innerHTML = svg;
    
    container.querySelectorAll('.bar-3d-rect').forEach(rect => {
        rect.addEventListener('mouseenter', (e) => showTooltip(e, rect.dataset.tooltip));
        rect.addEventListener('mouseleave', hideTooltip);
    });
}

function formatShort(v) {
    if (v >= 1000000) return (v / 1000000).toFixed(1) + 'M';
    if (v >= 1000) return (v / 1000).toFixed(1) + 'K';
    return v.toFixed(0);
}

// Monthly Income
document.getElementById('monthlyIncomeForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const amount = parseFloat(document.getElementById('monthlyIncomeAmount').value);
    if (isNaN(amount) || amount <= 0) return;
    monthlyIncome = amount;
    e.target.reset();
    showToast(`✓ Renda mensal definida em ${fmt(amount)}!`, '#10b981');
    renderMonthlyIncome();
    updateAll();
});

// Monthly Expenses
document.getElementById('monthlyExpenseForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const category = document.getElementById('expenseCategory').value;
    const amount = parseFloat(document.getElementById('expenseAmount').value);
    if (!category || isNaN(amount) || amount <= 0) return;
    monthlyExpenses[category] = amount;
    e.target.reset();
    showToast(`✓ Despesa adicionada!`, '#ef4444');
    renderMonthlyExpenses();
    updateAll();
});

function renderMonthlyIncome() {
    const container = document.getElementById('monthlyIncomeList');
    container.innerHTML = '';
    if (monthlyIncome > 0) {
        const div = document.createElement('div');
        div.className = 'flex items-center justify-between p-3 rounded-xl bg-emerald-900/30 border border-emerald-500/20';
        div.innerHTML = `
            <span class="text-emerald-300 font-500">Salário/Renda</span>
            <div class="flex items-center gap-2">
                <span class="mono text-emerald-400 font-600">${fmt(monthlyIncome)}</span>
                <button class="text-gray-600 hover:text-red-400 transition-colors" onclick="monthlyIncome=0;renderMonthlyIncome();updateAll();">
                    <i data-lucide="x" style="width:14px;height:14px;"></i>
                </button>
            </div>`;
        container.appendChild(div);
        lucide.createIcons();
    }
}

function renderMonthlyExpenses() {
    const container = document.getElementById('monthlyExpenseList');
    container.innerHTML = '';
    const btn = document.getElementById('clearExpensesBtn');
    btn.style.display = Object.keys(monthlyExpenses).length > 0 ? 'block' : 'none';
    
    const categories = {
        agua: '💧 Água',
        luz: '⚡ Energia',
        gas: '🔥 Gás',
        internet: '📡 Internet',
        telefone: '📱 Telefone',
        aluguel: '🏠 Aluguel',
        alimentacao: '🛒 Alimentação',
        transporte: '🚗 Transporte',
        saude: '🏥 Saúde',
        educacao: '📚 Educação',
        diversao: '💃 Diversão',
        academia: '🏋️‍♂️ Academia',
        outro: '📋 Outro',
    };
    
    Object.entries(monthlyExpenses).forEach(([cat, amount]) => {
        const div = document.createElement('div');
        div.className = 'flex items-center justify-between p-2.5 rounded-xl bg-red-900/30 border border-red-500/20 text-sm';
        div.innerHTML = `
            <span class="text-red-300">${categories[cat]}</span>
            <div class="flex items-center gap-2">
                <span class="mono text-red-400 font-600">${fmt(amount)}</span>
                <button class="text-gray-600 hover:text-red-400 transition-colors" onclick="delete monthlyExpenses['${cat}'];renderMonthlyExpenses();updateAll();">
                    <i data-lucide="x" style="width:12px;height:12px;"></i>
                </button>
            </div>`;
        container.appendChild(div);
    });
    lucide.createIcons();
}

document.getElementById('clearExpensesBtn').addEventListener('click', () => {
    monthlyExpenses = {};
    renderMonthlyExpenses();
    updateAll();
    showToast('✓ Despesas mensais limpas!', '#ef4444');
});

// Render all crypto modal grid
function renderAllCryptoGrid() {
    const grid = document.getElementById('cryptoModalGrid');
    grid.innerHTML = '';
    let count = 0;
    for (const [key, crypto] of Object.entries(CRYPTOS)) {
        if (count >= 300) break;
        const div = document.createElement('div');
        div.className = 'p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-amber-500/30 hover:bg-white/10 cursor-pointer transition-all group';
        div.innerHTML = `
            <div class="crypto-icon" style="background:${crypto.color};width:48px;height:48px;font-size:20px;margin-bottom:12px;">${crypto.icon}</div>
            <h3 class="text-white font-600 text-sm mb-1">${crypto.name}</h3>
            <p class="text-gray-400 text-xs mb-3">${crypto.symbol}</p>
            <button class="w-full py-2 rounded-lg bg-gradient-to-r from-amber-500/20 to-orange-500/20 hover:from-amber-500/30 hover:to-orange-500/30 border border-amber-500/30 text-amber-400 text-xs font-600 transition-all">
                Selecionar
            </button>
        `;
        div.addEventListener('click', () => {
            document.getElementById('cryptoSelect').value = key;
            const crypto = CRYPTOS[key];
            const selectedIcon = document.getElementById('selectedCryptoIcon');
            selectedIcon.style.background = crypto.color;
            selectedIcon.textContent = crypto.icon;
            selectedIcon.style.display = 'flex';
            document.getElementById('selectedCryptoText').textContent = crypto.name + ' (' + crypto.symbol + ')';
            document.getElementById('closeCryptoModal').click();
            document.getElementById('cryptoAmount').focus();
        });
        grid.appendChild(div);
        count++;
    }
    lucide.createIcons();
}

// Open crypto selector modal
document.getElementById('openCryptoSelector').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('cryptoSearchInput').value = '';
    const modal = document.getElementById('allCryptoModal');
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('opacity-100'), 10);
    modal.classList.remove('pointer-events-none');
    renderAllCryptoGrid();
});

// Close crypto modal
document.getElementById('closeCryptoModal').addEventListener('click', () => {
    document.getElementById('cryptoSearchInput').blur();
    const modal = document.getElementById('allCryptoModal');
    modal.classList.remove('opacity-100');
    setTimeout(() => {
        modal.style.display = 'none';
        modal.classList.add('pointer-events-none');
    }, 300);
});

document.getElementById('cryptoSearchInput').addEventListener('search', (e) => {
    if (e.target.value === '') e.target.blur();
});

document.getElementById('allCryptoModal').addEventListener('click', (e) => {
    if (e.target.id === 'allCryptoModal') {
        document.getElementById('closeCryptoModal').click();
    }
});

// Search functionality
document.getElementById('cryptoSearchInput').addEventListener('input', (e) => {
    const search = e.target.value.toLowerCase();
    const grid = document.getElementById('cryptoModalGrid');
    const items = grid.children;
    Array.from(items).forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(search) ? '' : 'none';
    });
});

// Crypto form submission
document.getElementById('cryptoForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const coin = document.getElementById('cryptoSelect').value;
    const amount = parseFloat(document.getElementById('cryptoAmount').value);
    const price = parseFloat(document.getElementById('cryptoPrice').value);
    if (!coin || isNaN(amount) || isNaN(price) || amount <= 0 || price <= 0) return;
    
    if (!cryptoPrices[coin]) {
        cryptoPrices[coin] = price;
    }
    
    cryptoHoldings.push({ id: ++cryptoId, coin, amount, price });
    e.target.reset();
    document.getElementById('selectedCryptoText').textContent = 'Selecione uma criptomoeda...';
    document.getElementById('selectedCryptoIcon').style.display = 'none';
    showToast(`✓ ${amount} ${CRYPTOS[coin].name} adicionado(s)!`, CRYPTOS[coin].color);
    updateAll();
});

// Fetch real prices
async function fetchRealPrices() {
    const coinMap = {
        btc: 'bitcoin', eth: 'ethereum', usdt: 'tether', bnb: 'binancecoin', sol: 'solana',
        xrp: 'ripple', usdc: 'usd-coin', ada: 'cardano', doge: 'dogecoin', dot: 'polkadot',
    };
    
    try {
        const ids = Object.values(coinMap).join(',');
        const response = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=brl`);
        if (!response.ok) throw new Error('API Error');
        const data = await response.json();
        Object.entries(coinMap).forEach(([key, geckoId]) => {
            if (data[geckoId] && data[geckoId].brl) {
                cryptoPrices[key] = data[geckoId].brl;
            }
        });
        updateAll();
    } catch (error) {
        console.error('Erro ao buscar preços:', error);
    }
}

function startPriceSimulation() {
    fetchRealPrices();
    setInterval(fetchRealPrices, 30000);
}

// Close modals
document.getElementById('closeModal').addEventListener('click', closeCryptoDetailModal);
document.getElementById('cryptoModal').addEventListener('click', (e) => {
    if (e.target.id === 'cryptoModal') closeCryptoDetailModal();
});

lucide.createIcons();
updateAll();
renderMonthlyIncome();
renderMonthlyExpenses();
startPriceSimulation();
