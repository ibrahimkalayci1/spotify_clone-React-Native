export const AlbumAPIoptions = {
            method: 'GET',
            url: 'https://spotify23.p.rapidapi.com/search/',
            params: {
                q: 'Türkiyede Popüler',
              type: 'albums',
              offset: '0',
              limit: '10',
              numberOfTopResults: '5'
            },
            headers: {
              'x-rapidapi-key': '0d3510bb57msha248fbede81a5e0p17028fjsn0730b4798126',
              'x-rapidapi-host': 'spotify23.p.rapidapi.com'
            }
          };

          export const ArtistAPIOptions ={
              method: 'GET',
              url: 'https://spotify23.p.rapidapi.com/search/',
              params: {
                q: 'Türkiyede Popüler olanlar',
                type: 'artists',
                offset: '0',
                limit: '10',
                numberOfTopResults: '5'
              },
              headers: {
                'x-rapidapi-key': '0d3510bb57msha248fbede81a5e0p17028fjsn0730b4798126',
                'x-rapidapi-host': 'spotify23.p.rapidapi.com'
              }
            };
          
            export const ProfileAPIOptions = {
              method: 'GET',
              url: 'https://spotify23.p.rapidapi.com/user_profile/',
              params: {
                id: 'nocopyrightsounds',
                playlistLimit: '10',
                artistLimit: '10'
              },
              headers: {
                'x-rapidapi-key': '0d3510bb57msha248fbede81a5e0p17028fjsn0730b4798126',
                'x-rapidapi-host': 'spotify23.p.rapidapi.com'
              }
            };


            export const SearchAPIOptions = {
              
       method: 'GET',
       url: 'https://shazam.p.rapidapi.com/search',
       params: {
         term: 'kiss the rain',
         locale: 'tr-TR',
         offset: '0',
         limit: '5'
       },
       headers: {
         'x-rapidapi-key': '0d3510bb57msha248fbede81a5e0p17028fjsn0730b4798126',
         'x-rapidapi-host': 'shazam.p.rapidapi.com'
                      
                    }
            }

            // 337139bc0dmshfcb02f960da296ap12210bjsn34c33ef0ee43
            // 0d3510bb57msha248fbede81a5e0p17028fjsn0730b4798126
            // b4638bc5b2msh84029b35aedd0dcp1f8a30jsn210eed3b2a46