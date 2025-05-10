import { ActivityIndicator, FlatList, Image, Pressable, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import LinearGradient from 'react-native-linear-gradient'
import { ArrowCircleDown, ArrowLeft, Backward10Seconds, Forward10Seconds, Heart, Pause, Play, SearchNormal } from 'iconsax-react-native'
import { notFoundImage } from '../utils/constants'
import { SearchAPIOptions } from '../utils/apiOptions'
import axios from 'axios'
import SongCard from '../components/SongCard'
import Modal from 'react-native-modal'
import TrackPlayer, { useProgress } from 'react-native-track-player'




const SongsScreen = ({ navigation }) => {

  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState("türk");
  const [error, setError] = useState(null);
  const [songs, setSongs] = useState([]);
  const [modelVisible, setModelVisible] = useState(true)
  const [selectedTrack,setSelectedTrack] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  
  // şarkıda kaçıncı dakikadayyız hesaplayan fonksiyon
  const progress = useProgress();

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
      console.log("songs:", formattedSongs);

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
        TrackPlayer?.CAPABILITY_PLAY,
        TrackPlayer?.CAPABILITY_PAUSE,
        TrackPlayer?.CAPABILITY_STOP,
        TrackPlayer?.CAPABILITY_SKIP_TO_NEXT,
        TrackPlayer?.CAPABILITY_SKIP_TO_PREVIOUS,
        TrackPlayer?.CAPABILITY_SEEK_TO,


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
    setModelVisible(true)
    setIsPlaying(true);  
 } catch (err) {
  console.log(err)
  setError(err.mesage)
 }
}

const formatTime = (seconds) => {
  // saniyeyi dakikaya çevir
  const mins = Math.floor(seconds / 60)

  // toplam saniyeden geriye kalanı hesapla
  const secs = Math.floor(seconds % 60 )

  return `  ${mins <10 ? "0" : "" }  ${mins} : ${secs<10 ? "0" : "" } ${secs} `
}

const seekBackward = async() => {

const position = await TrackPlayer.getPosition();

await TrackPlayer.seekTo(position - 10 )

}

const seekForward = async() => {

  const position = await TrackPlayer.getPosition();
  
  await TrackPlayer.seekTo(position + 10 )
  
  }


const togglePlayback = async () => {
  if(isPlaying) {
    await TrackPlayer.pause();
  }else {
    await TrackPlayer.play();
  }

  setIsPlaying(!isPlaying)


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
                gap: 10, 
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
            keyExtractor={item => item.key}
            //  scrollview ve flatlist ikisi de aynı yöne kaydırılabilir olduğu için
            // iç içe kullanırken birinin kaydırılabilirliğini kapattık
            scrollEnabled={false}
            nestedScrollEnabled={false}
            renderItem={
              ({ item }) => (
                // <SongCard item={item}  handlePlay={handlePlay} />
                <View>
                  <Text>
                    şarkı
                  </Text>
                </View>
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
            position:"relative",
            marginTop:200,
            paddingHorizontal:10,
            borderRadius:30
          }}
          >
         <View  
         style={{
           flexDirection:"row",
           justifyContent:"start",
            alignItems:"center", 
            marginTop:30,
            marginHorizontal:20
         }}>
             <TouchableOpacity  
             style={{
               
             }}
             onPress={() => setModelVisible(false) }
             >
               <ArrowCircleDown
                    size={25}
                    color='white'
                    />
                  </TouchableOpacity>

                     <Text style ={{
                      fontSize:25,
                      color:"white",
                      marginLeft:20
                        }}  
                         >
                      Track Player
                     </Text>

                   </View>
                     
            <View 
           style={{
         width:320,height:350, marginTop:20, alignItems:"center",justifyContent:"center"}} >
         <Image 
         source={{uri:selectedTrack?.images?.coverarthq || selectedTrack?.images?.coverart || notFoundImage }}
                      
              style={{width:"100%", height:"100%",borderRadius:20 }}
                      resizeMethod='cover'
                      />

           </View>
            {/* yazı view i */}
           <View style={{marginTop:20,marginHorizontal:10}} >
            <View style={{flexDirection:"row", justifyContent:"space-between", marginRight:20 }} >
            <Text style={{color:"white", fontSize:20,fontWeight:800 }} > 
            {selectedTrack?.title}  
            </Text>
            <Heart  
            size="24"
            color="rgb(3, 2, 2)"
            />
            </View>
            <Text style={{color:"gray", fontSize:16, fontWeight:600 }} > 
            {selectedTrack?.subtitle}  
            </Text>
           </View>
           <View style={{flex:1,marginTop:15}}>
            
            {/* progress ikapsayan view */}
            <View style={{
              width:"100%",
              marginTop:10,
              height:3,
              backgroundColor:"gray",
              borderRadius:5
            }} >
              {/* progressbarın kendisi */}
           <View
           style={[styles.progressbar, {
            width:`${(progress.position / progress.duration) * 100}%`   
           } ]}
           ></View>
           
           {/* progress bar top */}
           
            <View style={{
              position:"absolute",
              top:-3,
              width:10,
              height:10,
              backgroundColor:"white",
              borderRadius:5,
              left:`${(progress.position / progress.duration) * 100}%`
            }} >

            </View>
            
            
            
            </View>

            {/* süre view i */}

           </View>

              <View 
              style={{
                marginTop:12,
                flexDirection:"row",
                justifyContent:"space-between",
                alignItems:"center"
              }}
              >
      <Text style={{color:"white", fontSize:15
                }}
                >
                  {
                    // şu ankisüreyi formtlayp ekrana bas
                  formatTime(progress.position)
                  }               
               </Text  >

                <Text  
                style={{
                  color:"white",
                  fontSize:15,
                  marginRight:15
                }}
                >
              {
                 // toplam süreyi formatlayıp ekrana bas
              formatTime(progress.duration)

              }
                </Text>
              </View   >

              {/* kontrol butonları */}
            <View style={{

          marginTop:20,
          flexDirection:"row",
          justifyContent:"center",
          alignItems:"center",
          gap:50


            }} >
              {/* geriye sarma */}
              <TouchableOpacity  
              onPress={seekBackward}
              >
                   <Backward10Seconds 
                   size={32}
                   color="#FF8A65"
                   />
              </TouchableOpacity>

             {/* dondur oynat */}
             <TouchableOpacity  
             onPress={togglePlayback}
             
             >
                  {


      isPlaying ? <Pause size={"24"} color='white' /> 
      : <Play size={"24"} color='white'  />


                  }
              </TouchableOpacity>

              {/* ileri sarma */}
              <TouchableOpacity  
              
              onPress={seekForward}
              
              >
                  <Forward10Seconds 
                  size={32} 
                  color='#FF8A65'
                  />
              </TouchableOpacity>
  

            </View>

          </LinearGradient>
          
         </Modal>

      </ScrollView>
    </LinearGradient>















  )
}

export default SongsScreen

const styles = StyleSheet.create({
  progressbar:{
    height:"100%",
    backgroundColor:"rgb(0,255,0)"
  }
})