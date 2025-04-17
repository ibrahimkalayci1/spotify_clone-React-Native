import { ActivityIndicator, FlatList, Image, Pressable, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import LinearGradient from 'react-native-linear-gradient'
import { ArrowLeft, SearchNormal } from 'iconsax-react-native'
import { notFoundImage } from '../utils/constants'
import { SearchAPIOptions } from '../utils/apiOptions'
import axios from 'axios'
import SongCard from '../components/SongCard'
import Modal from 'react-native-modal'
import TrackPlayer, { Capability } from 'react-native-track-player'




const SongsScreen = ({ navigation }) => {

  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState("türk");
  const [error, setError] = useState(null);
  const [songs, setSongs] = useState([]);
  const [modelVisible, setModelVisible] = useState(true)
  const [selectedTrack,setSelectedTrack] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  
  
  //arama sonuçları için tuttuğumuz state
  const [searchQueryText, setSearchQueryText] = useState("")




  const handleSearch = async () => {

    const options = SearchAPIOptions;
    options.params.term = searchText;

    try {
      const response = await axios.request(options)

      console.log("handleSearch cevabı", response?.data?.tracks?.hits)

      const formattedSongs = response?.data?.tracks?.hits?.map((song) => (song?.track));

      setSongs(formattedSongs);
      console.log("songs:", songs);

    } catch (error) {
      console.log(error)
      setError(error.message)
    }
    finally {
      setLoading(false)
    }
  }


// track player ile oynatıcıyı çalışır hale getireceğiz
const setupPlayer=async () => {
  try {
    // track player kurulumu yap
    await TrackPlayer.setupPlayer();

    TrackPlayer.updateOptions({
      capabilities:[
        TrackPlayer.CAPABILITY_PLAY,
        TrackPlayer.CAPABILITY_PAUSE,
        TrackPlayer.CAPABILITY_STOP,
        TrackPlayer.CAPABILITY_SKIP_TO_NEXT,
        TrackPlayer.CAPABILITY_SKIP_TO_PREVIOUS,
        TrackPlayer.CAPABILITY_SEEK_TO,


      ],
    });
  } catch (error) {
    console.log(error)
  }
}

const handlePlay = async(track) => {
  const trackData ={
    id: track?.key,
    // actionların içinden type ı uri olanı bul ve urisini al
    url:track?.hub?.action?.find(action=>  action?.type === "uri").uri,
    title: track?.title,
    artist:track?.subtitle,
    artwork: track?.images?.coverart
  }
 
 try {
    await TrackPlayer?.reset();
    await TrackPlayer?.add(trackData);
    await TrackPlayer?.play();
    setSelectedTrack(track);
    setIsPlaying(true);  
 } catch (err) {
  console.log(err)
  setError(err.mesage)
 }
}


  useEffect(() => {
    
    handleSearch();
    setupPlayer();
  }, [])



  return (
    <LinearGradient colors={["#040305", "#131624"]} style={{ flex: 1 }} >
      <ScrollView style={{ flex: 1, marginTop: 10, }} >
        <View style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center"
        }}
        >
          <TouchableOpacity onPress={() => navigation.goBack()}
            style={{ marginHorizontal: 15 }}
          >
            <ArrowLeft size={32} color='white' />
          </TouchableOpacity>


          <Pressable
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginHorizontal: 10,
              marginTop: 10
            }}
          >
            <Pressable
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 10, // string değil, number olmalı
                height: 40,
                backgroundColor: "rgb(20,20,20)",
                borderRadius: 8,
                paddingHorizontal: 10,
                width: "85%",
              }}
            >
              <SearchNormal 
              size={25} 
              color="white" 
              />

              <TextInput
                style={{
                  flex: 1, // burada büyüsü bu
                  color: "white",
                  fontWeight: "500",
                }}
                placeholder="Search"
                placeholderTextColor="gray"
                onChangeText={setSearchText}  
                // {(text)  => setSearchText(text) }
                onSubmitEditing={handleSearch}
              />



            </Pressable>
          </Pressable>
        </View>

        <View style={{ marginHorizontal: 15, marginVertical: 10, marginTop:30, gap:10 }} >
          <Text style={{ fontSize: 18, color: "white", fontWeight: "bold" }} >
              
              {
              searchText === "" ? "Search Songs" : `${searchText} için 
              arama sonuçları:` 
             }
              
          </Text>
          {
            loading ? 
            <ActivityIndicator  size={"large"} color={"gray"} />
            :
          <FlatList
            data={songs}
            keyExtractor={song => song.key}
            //  scrollview ve flatlist ikisi de aynı yöne kaydırılabilir olduğu için
            // iç içe kullanırken birinin kaydırılabilirliğini kapattık
            scrollEnabled={false}
            nestedScrollEnabled={false}
            renderItem={
              ({ item }) => (
                <SongCard item={item}  handlePlay={handlePlay} />
              )
            }
          />
        }
        </View>
  
         <Modal 
         isVisible={modelVisible} 
         onBackdropPress={() => setModelVisible(false) }
         swipeDirection="down"
         onSwipeComplete={()  => setModelVisible(false) }
         >
          <LinearGradient
          colors={["rgb(255,255,255)", "rgb(0,0,0)"  ]}
          start={{x:0, y:0}}
          end={{x:0,y:1}}
          style={{
            width:"100%",
            height:"100%",
            paddingTop:60,
            paddingHorizontal:10,
            borderRadius:30
          }}
          >

          

          </LinearGradient>
          
         </Modal>

      </ScrollView>
    </LinearGradient>















  )
}

export default SongsScreen

const styles = StyleSheet.create({})