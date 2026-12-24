// Стартовая коллекция: сведения о релизах, а не аудиозаписи.
// Источники трек-листов и изображений перечислены в README.md.
function makeTracks(pairs) {
    return pairs.map(([name, duration]) => ({ name, duration, isFavorite: false }));
}

const initialAlbums = [
    { id: 'e-2019', artist: 'Ecco2k', title: 'E', year: 2019, genre: 'Art pop', cover: 'covers/e.png', rating: 0, tracks: makeTracks([
        ['AAA Powerline', '4:12'], ['Peroxide', '3:34'], ['Fragile', '2:53'],
        ['Bliss Fields', '0:22'], ['Fruit Bleed Juice', '1:12'], ['Cc', '2:34'],
        ['Calcium', '3:44'], ['Sugar & Diesel', '3:19'], ["Don't Ask", '2:20'],
        ['Security!', '2:35'], ['Time', '2:01'], ['Blue Eyes', '1:33']
    ]) },
    { id: 'yeezus-2013', artist: 'Kanye West', title: 'Yeezus', year: 2013, genre: 'Industrial hip-hop', cover: 'covers/yeezus.png', rating: 0, tracks: makeTracks([
        ['On Sight', '2:36'], ['Black Skinhead', '3:08'], ['I Am A God', '3:52'],
        ['New Slaves', '4:16'], ['Hold My Liquor', '5:27'], ["I'm In It", '3:55'],
        ['Blood On The Leaves', '6:00'], ['Guilt Trip', '4:04'], ['Send It Up', '2:58'], ['Bound 2', '3:49']
    ]) },
    { id: 'butcher-house-2023', artist: 'Sematary', title: 'Butcher House', year: 2023, genre: 'Horrorcore', cover: 'covers/butcher.jpg', rating: 0, tracks: makeTracks([
        ['Haunted Mound Reapers', '3:47'], ['Babayaga', '2:45'], ['In Tha Field Where I Found U', '1:56'],
        ['Suffer (feat. Buckshot)', '3:51'], ['Hallowed Be My Wrist (feat. Sickboyrari, Turnabout & Hackle)', '3:34'],
        ['Hate And Gasoline', '2:52'], ['Smokin Out Da Grave', '2:50'], ["We Don't Dial 911", '2:46'],
        ['Angelmakers (feat. Turnabout)', '3:25'], ['Burn A Cop Car', '2:04'], ['Go Dig My Grave', '2:42'], ['Little Lamb', '2:30']
    ]) },
    { id: 'graduation-2007', artist: 'Kanye West', title: 'Graduation', year: 2007, genre: 'Hip-hop', cover: 'covers/graduation.png', rating: 0, tracks: makeTracks([
        ['Good Morning', '3:15'], ['Champion', '2:47'], ['Stronger', '5:12'], ['I Wonder', '4:03'],
        ['Good Life (feat. T-Pain)', '3:26'], ["Can't Tell Me Nothing", '4:31'], ['Barry Bonds (feat. Lil Wayne)', '3:24'],
        ['Drunk and Hot Girls (feat. Mos Def)', '5:13'], ['Flashing Lights', '3:57'], ['Everything I Am (feat. DJ Premier)', '3:47'],
        ['The Glory', '3:32'], ['Homecoming (feat. Chris Martin)', '3:24'], ['Big Brother', '4:48'], ['Good Night', '3:06']
    ]) },
    { id: 'rainbow-bridge-2019', artist: 'Sematary', title: 'Rainbow Bridge', year: 2019, genre: 'Horrorcore', cover: 'covers/rainbow.png', rating: 0, tracks: makeTracks([
        ['Slaughter House', '3:21'], ['Reverence', '3:44'], ['Bunny Suit', '3:01'], ['Pain', '3:12'],
        ['Toolbox', '4:49'], ['Dental Floss', '2:57'], ['Creatine', '3:05'], ['Arson', '3:38'],
        ["I'm Reloading", '2:36'], ['Shotgun', '3:52'], ['Cemetery', '2:08'], ['The Great Mothman', '3:04']
    ]) },
    { id: 'ye-2018', artist: 'Kanye West', title: 'ye', year: 2018, genre: 'Hip-hop', cover: 'covers/ye.png', rating: 0, tracks: makeTracks([
        ['I Thought About Killing You', '4:34'], ['Yikes', '3:09'], ['All Mine', '2:26'],
        ["Wouldn't Leave", '3:26'], ['No Mistakes', '2:03'], ['Ghost Town', '4:31'], ['Violent Crimes', '3:35']
    ]) }
];
