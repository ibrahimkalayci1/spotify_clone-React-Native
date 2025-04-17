import { Image, Pressable, ScrollView, StyleSheet, Text, Touchable, TouchableOpacity, View } from 'react-native'
import React , {useContext} from 'react'
import LinearGradient from 'react-native-linear-gradient'
import { AlbumContext } from '../context/AlbumContext'
import Loader from '../components/Loader'
import { CloudLightning, Star } from 'iconsax-react-native'
import Error from '../components/Error'
import { imageURL } from '../utils/constants.js'
import { ArtistContext } from '../context/ArtistContext.jsx'
import AlbumCard from '../components/AlbumCard.jsx'
import ArtistCard from '../components/ArtistCard.jsx'
import { SCREENS } from '../utils/helpers.js'



const HomeScreen = ({navigation}) => {
  
  const {albums, loading, error} = useContext(AlbumContext);
  
  const {artists, loading: artLoading, error: artError } = useContext(ArtistContext);
  
  
  return (
    <LinearGradient colors={["#040305","#131624"]} style={{flex:1}}>
      {
        loading ? (
          <Loader />
        ) 
        : error ? (
          <Error error={error} />
        )
        :
        <ScrollView  
        style={{marginTop: 10 }} 
        contentContainerStyle={{paddingBottom: 100}}
        >
        
        <View style={styles.header}>
          <Pressable 
          style={styles.headerContent} 
          onPress={() => navigation.navigate(SCREENS.PROFILE) }
          >
          <Image
              source={{uri: imageURL }}
              style={styles.headerImage}
            />
          
          <Text style={styles.headerText} >Udemig</Text>
             
          </Pressable>

          <CloudLightning color='white' size={20} />
        </View>


        <Pressable style={styles.tabButtons} 
          >
          <Pressable style={styles.tabButton} 
          onPress={() => navigation.navigate(SCREENS.SONGS) }>
            <Text style={styles.tabButtonText} >Music</Text>
          </Pressable>

          <Pressable style={styles.tabButton} 
          onPress={() => navigation.navigate(SCREENS.SONGS) } >
            <Text style={styles.tabButtonText} >Podcasts & Show </Text>
          </Pressable>
        </Pressable>
         





       <View>
        <Pressable style={styles.likedSongs}>
          <LinearGradient colors={["#33006F", "#FFFFFF" ]} >
            <Pressable>
              <Star color="white" size={25}  />
            </Pressable>
          </LinearGradient>
            <Text style={styles.likedSongsText} >Caz</Text>
        </Pressable>

        <Pressable style={styles.likedSongs}>
          <LinearGradient colors={["#33006F", "#FFFFFF" ]} >
            <Pressable>
              <Star color="white" size={25}  />
            </Pressable>
          </LinearGradient>
            <Text style={styles.likedSongsText} >Rock & Roll</Text>
        </Pressable>

        <Pressable style={styles.likedSongs}>
          <LinearGradient colors={["#33006F", "#FFFFFF" ]} >
            <Pressable>
              <Star color="white" size={25}  />
            </Pressable>
          </LinearGradient>
            <Text style={styles.likedSongsText} >Blues</Text>
        </Pressable>

        <Text style={styles.sectionStyle}> Your Trip Artist </Text>
        {/* {artisler scrollview} */}

          <ScrollView horizontal showsHorizontalScrollIndicator={false} >

          {
            artists?.map((artist,index)  => (
             <ArtistCard artist={artist} key={index} />
            ) )
          }


          </ScrollView>

       </View>

        <View style ={{height:10}}  />

        <Text style={styles.sectionStyle}> Popular Album </Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} >
           {

             albums?.map((album,index) => (

      <AlbumCard album={album}  key={index} />
    ) )
   }
        </ScrollView>


        </ScrollView>
      }


    </LinearGradient>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
  header:{
    padding: 10,
    flexDirection:"row",
    justifyContent:"space-between",
    alignItems: "center"
  },

  headerImage:{
    width: 40,
    height: 40,
     padding: 10,
     borderRadius:20,
     resizeMode: "cover",
    
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
  },
  headerText: {
    color: 'white',
    fontSize: 20,
    fontWeight: '500',
    marginLeft: 10,
  },
  tabButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginVertical: 5,
    marginHorizontal: 12,
  },
  tabButton: {
    backgroundColor: '#282828',
    padding: 10,
    borderRadius: 30,
  },
  tabButtonText: {
    color: 'white',
    fontSize: 15,
  },
  likedSongs: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: 4,
    marginHorizontal: 10,
    marginVertical: 8,
    backgroundColor: '#202020',
  },
  likedSongsText: {
    color: 'white',
    fontSize: 13,
    fontWeight: 'bold',
  },
  sectionStyle: {
    color: 'white',
    marginHorizantal: 10,
    fontSize: 19,
    fontWeight: 'bold',
    marginTop: 10,
  }
  
})