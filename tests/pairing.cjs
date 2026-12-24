// Run with a local Firestore emulator on 8778 and @firebase/rules-unit-testing.
const {initializeTestEnvironment,assertFails}=require('@firebase/rules-unit-testing');
const {doc,setDoc,getDoc,getDocs,query,where,collection,updateDoc,deleteDoc,serverTimestamp,Timestamp,setLogLevel}=require('firebase/firestore');
(async()=>{
 setLogLevel('error');
 const env=await initializeTestEnvironment({projectId:'demo-lkc',firestore:{host:'127.0.0.1',port:8778,rules:require('fs').readFileSync('firestore.rules','utf8')}});
 try{
  await env.clearFirestore();
  const db=(uid,google=false)=>env.authenticatedContext(uid,{email:uid+'@example.com',email_verified:google,firebase:{sign_in_provider:google?'google.com':'anonymous'}}).firestore();
  const dad=db('dad',true),mum=db('mum',true),ipad=db('ipad'),other=db('other');
  const cafe=d=>doc(d,'cafes/test'),kid=d=>doc(d,'kidviews/test');
  await setDoc(cafe(dad),{owner:'dad',members:['dad@example.com']});
  await assertFails(getDoc(cafe(mum)));
  await updateDoc(cafe(dad),{members:['dad@example.com','mum@example.com']});
  await getDocs(query(collection(mum,'cafes'),where('members','array-contains','mum@example.com')));
  await setDoc(kid(mum),{device:null,issued:serverTimestamp(),cafe:'test',wishes:[],bal:10});
  await assertFails(getDoc(kid(ipad)));
  await updateDoc(kid(ipad),{device:'ipad'});
  await updateDoc(kid(ipad),{device:'ipad'});
  await getDoc(kid(ipad));
  await assertFails(getDoc(kid(env.unauthenticatedContext().firestore())));
  await assertFails(getDoc(cafe(ipad)));
  await assertFails(updateDoc(kid(other),{device:'other'}));
  await assertFails(getDoc(kid(other)));
  await assertFails(updateDoc(kid(ipad),{bal:1000}));
  await updateDoc(kid(ipad),{wishes:[],claims:[{look:'bow'}]});
  await updateDoc(kid(dad),{bal:20});
  await updateDoc(kid(dad),{device:null,issued:Timestamp.fromMillis(Date.now()-360000)});
  await assertFails(updateDoc(kid(ipad),{device:'ipad'}));
  await deleteDoc(kid(mum));
  await assertFails(getDoc(kid(ipad)));
  console.log('Pairing rules passed');
 }finally{await env.cleanup()}
})();
