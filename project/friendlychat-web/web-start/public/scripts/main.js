/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
'use strict';
let nickame = "";

function Popup(){
    var options = {
        type:"html",
        htmlSelector: "#popup"
    };
    $(this).simplePopup(options);
}
function sendNickname(){
    $(document).ready(function(){
        $("#popup").html('#nickname');
        var nickname = $("#nickname").val();
        SaveUidNick(nickname);

        $(".close").on("click", function(){
            history.go(0);
        });
        setTimeout(function() {
        	$(".close").click();
		}, 450);
    });
}

function SaveUidNick(_nickname){
    firebase.auth().onAuthStateChanged(function(user) {
        if (user) {
            // User is signed in.
            var _isAnonymous = user.isAnonymous;
            var _uid = user.uid;
            firebase.firestore().collection('users_anony').doc(_uid).set({
                nickname: _nickname,
                uid: _uid,
                profilePicUrl: getProfilePicUrl(),
                timestamp: firebase.firestore.FieldValue.serverTimestamp()
            }).catch(function(error) {
                console.error('Error writing new message to database', error);
            });
            
        
            getUserName();
            getLoadUid();
        } 
    });
}

function getLoadUid(){
    let uid;
    firebase.auth().onAuthStateChanged(function(user){
        if(user){
            uid = user.uid;
            getLTimestamp(uid);
        }
    });
}


function getLTimestamp(uid){
    firebase.auth().onAuthStateChanged(function(user){
        if(user){
            let citiesRef = firebase.firestore().collection('users_anony').doc(uid);
            let _data;
            citiesRef.get().
                then(doc=>{
                    _data = doc.data();
                    if(typeof _data != 'undefined'){
                        loadMessages(doc.data()['timestamp']);
                    }
                });
        }
    });

}

// Signs-in Friendly Chat.
function signIn() {
  //alert('TODO: Implement Google Sign-In');
  // TODO 1: Sign in Firebase with credential from the Google user.
    //var provider = new firebase.auth.GoogleAuthProvider();
    //firebase.auth().signInWithPopup(provider);
    //
    //
    firebase.auth().signInAnonymously().catch(function(error) {
    // Handle Errors here.
        var errorCode = error.code;
        var errorMessage = error.message;
    });
    Popup();
}
// Signs-out of Friendly Chat.
function signOut() {
  // TODO 2: Sign out of Firebase.
    firebase.auth().signOut();
    history.go(0);
}

// Initiate firebase auth.
function initFirebaseAuth() {
  // TODO 3: Initialize Firebase.

    firebase.auth().onAuthStateChanged(authStateObserver);
}

// Returns the signed-in user's profile Pic URL.
function getProfilePicUrl(photo_url) {
  // TODO 4: Return the user's profile pic URL.
    return '/images/profile_placeholder.png';
    //return '/images/profile_placeholder.png';
}


// Returns the signed-in user's display name.
function getUserName() {
    let citiesRef = firebase.firestore().collection('users_anony');
    let nickname = "";
    let uid = "";

    firebase.auth().onAuthStateChanged(function(user){
        if(user){
            uid = user.uid;
            getUserUidtoName(uid);
        }
    });
}

function getUserUidtoName(uid){
    let username = "";
    firebase.auth().onAuthStateChanged(function(user){
        if(user){
            let citiesRef = firebase.firestore().collection('users_anony').doc(uid);
            let _data;
            citiesRef.get().
                then(doc => { 
                    _data = doc.data();
                    if(typeof _data != 'undefined'){
                        setUserName(_data['nickname']); 
                    }
                }
            );
        }
    });
}

function setUserName(_name){
    var UserName = _name;
    userNameElement.textContent = UserName;
}

function CreateUserName(){
    return "samsung" + Math.floor(Math.random() * 10000);
}

// Returns true if a user is signed-in.
function isUserSignedIn() {
  // TODO 6: Return true if a user is signed-in.
     
    return !!firebase.auth().currentUser;
    //
    //var ret = firebase.auth().getIdToken();

    //return ret;
}

// Saves a new message on the Firebase DB.
function saveMessage(nickname, messageText) {
  // TODO 7: Push a new message to Firebase.
    return firebase.firestore().collection('messages').add({
        name: nickname,
        text: messageText,
        profilePicUrl: getProfilePicUrl(),
        timestamp: firebase.firestore.FieldValue.serverTimestamp()
        }).catch(function(error) {
            console.error('Error writing new message to database', error);
    });
}

// Loads chat messages history and listens for upcoming ones.
function loadMessages(timestamp) {
  // TODO 8: Load and listens for new messages.
    firebase.auth().onAuthStateChanged(function(user) {
    if (user) {
      var query = firebase.firestore()
                  .collection('messages')
                  .orderBy('timestamp', 'desc')
                  .limit(12);
        query.onSnapshot(function(snapshot) {
        snapshot.docChanges().forEach(function(change) {
        if (change.type === 'removed') {
            deleteMessage(change.doc.id);
        } else {
            var message = change.doc.data();
            var current = new Date(timestamp * 1000);
            var btw = new Date(message.timestamp * 1000);
            if(current.getTime() <= btw.getTime()){
                displayMessage(change.doc.id, message.timestamp, message.name,
                       message.text, message.profilePicUrl, message.imageUrl);
            }
        }
        });
        });
    }
    });
}

// Saves a new message containing an image in Firebase.
// This first saves the image in Firebase storage.
function saveImageMessage(nickname, file) {
  // TODO 9: Posts a new image as a message.
    firebase.firestore().collection('messages').add({
    name: nickname,
    imageUrl: LOADING_IMAGE_URL,
    profilePicUrl: getProfilePicUrl(),
    timestamp: firebase.firestore.FieldValue.serverTimestamp()
  }).then(function(messageRef) {
    // 2 - Upload the image to Cloud Storage.
    var filePath = firebase.auth().currentUser.uid + '/' + messageRef.id + '/' + file.name;
    return firebase.storage().ref(filePath).put(file).then(function(fileSnapshot) {
      // 3 - Generate a public URL for the file.
      return fileSnapshot.ref.getDownloadURL().then((url) => {
        // 4 - Update the chat message placeholder with the image's URL.
        return messageRef.update({
          imageUrl: url,
          storageUri: fileSnapshot.metadata.fullPath
        });
      });
    });
  }).catch(function(error) {
    console.error('There was an error uploading a file to Cloud Storage:', error);
  });
}

// Saves the messaging device token to the datastore.
function saveMessagingDeviceToken() {
  // TODO 10: Save the device token in the realtime datastore
    firebase.messaging().getToken().then(function(currentToken) {
    if (currentToken) {
      console.log('Got FCM device token:', currentToken);
      // Saving the Device Token to the datastore.
      firebase.firestore().collection('fcmTokens').doc(currentToken)
          .set({uid: firebase.auth().currentUser.uid});
    } else {
      // Need to request permissions to show notifications.
      requestNotificationsPermissions();
    }
  }).catch(function(error){
    console.error('Unable to get messaging token.', error);
  });
}

// Requests permissions to show notifications.
function requestNotificationsPermissions() {
  // TODO 11: Request permissions to send notifications.
    //
    console.log('Requesting notifications permission...');
  firebase.messaging().requestPermission().then(function() {
    // Notification permission granted.
    saveMessagingDeviceToken();
  }).catch(function(error) {
    console.error('Unable to get permission to notify.', error);
  });
}

// Triggered when a file is selected via the media picker.
function onMediaFileSelected(event) {
  event.preventDefault();
  var file = event.target.files[0];

  // Clear the selection in the file picker input.
  imageFormElement.reset();

  // Check if the file is an image.
  if (!file.type.match('image.*')) {
    var data = {
      message: 'You can only share images',
      timeout: 2000
    };
    signInSnackbarElement.MaterialSnackbar.showSnackbar(data);
    return;
  }
  // Check if the user is signed-in
  if (checkSignedInWithMessage()) {
    saveImageMessage(userNameElement.textContent, file);
  }
}

// Triggered when the send new message form is submitted.
function onMessageFormSubmit(e) {
  e.preventDefault();
  // Check that the user entered a message and is signed in.
  if (messageInputElement.value && checkSignedInWithMessage()) {
    saveMessage(userNameElement.textContent, messageInputElement.value).then(function() {
      // Clear message text field and re-enable the SEND button.
      resetMaterialTextfield(messageInputElement);
      toggleButton();
    });
  }
}

// Triggers when the auth state change for instance when the user signs-in or signs-out.
function authStateObserver(user) {
  if (user) { // User is signed in!
    // Get the signed-in user's profile pic and name.
    getUserName();
    var profilePicUrl = getProfilePicUrl();

    // Set the user's profile pic and name.
    userPicElement.style.backgroundImage = 'url(' + addSizeToGoogleProfilePic(profilePicUrl) + ')';

    // Show user's profile and sign-out button.
    userNameElement.removeAttribute('hidden');
    userPicElement.removeAttribute('hidden');
    signOutButtonElement.removeAttribute('hidden');

    // Hide sign-in button.
    signInButtonElement.setAttribute('hidden', 'true');

    // We save the Firebase Messaging Device token and enable notifications.
    //saveMessagingDeviceToken();
  } else { // User is signed out!
    // Hide user's profile and sign-out button.
    userNameElement.setAttribute('hidden', 'true');
    userPicElement.setAttribute('hidden', 'true');
    signOutButtonElement.setAttribute('hidden', 'true');

    // Show sign-in button.
    signInButtonElement.removeAttribute('hidden');
  }
}

// Returns true if user is signed-in. Otherwise false and displays a message.
function checkSignedInWithMessage() {
  // Return true if the user is signed in Firebase
  if (isUserSignedIn()) {
    return true;
  }

  // Display a message to the user using a Toast.
  var data = {
    message: 'You must sign-in first',
    timeout: 2000
  };
  signInSnackbarElement.MaterialSnackbar.showSnackbar(data);
  return false;
}

// Resets the given MaterialTextField.
function resetMaterialTextfield(element) {
  element.value = '';
  element.parentNode.MaterialTextfield.boundUpdateClassesHandler();
}

// Template for messages.
var MESSAGE_TEMPLATE =
    '<div class="message-container">' +
      '<div class="spacing"><div class="pic"></div></div>' +
      '<div class="name"></div>' +
      '<div class="message"></div>' +
      '<div class="timestamp"></div>' +
    '</div>';

// Adds a size to Google Profile pics URLs.
function addSizeToGoogleProfilePic(url) {
  if (url.indexOf('googleusercontent.com') !== -1 && url.indexOf('?') === -1) {
    return url + '?sz=150';
  }
  return url;
}

// A loading image URL.
var LOADING_IMAGE_URL = 'https://www.google.com/images/spin-32.gif?a';

// Delete a Message from the UI.
function deleteMessage(id) {
  var div = document.getElementById(id);
  // If an element for that message exists we delete it.
  if (div) {
    div.parentNode.removeChild(div);
  }
}

function createAndInsertMessage(id, timestamp) {
  const container = document.createElement('div');
  container.innerHTML = MESSAGE_TEMPLATE;
  const div = container.firstChild;
  div.setAttribute('id', id);

  // If timestamp is null, assume we've gotten a brand new message.
  // https://stackoverflow.com/a/47781432/4816918
  timestamp = timestamp ? timestamp.toMillis() : Date.now();
  div.setAttribute('timestamp', timestamp);

  // figure out where to insert new message
  const existingMessages = messageListElement.children;
  if (existingMessages.length === 0) {
    messageListElement.appendChild(div);
  } else {
    let messageListNode = existingMessages[0];

    while (messageListNode) {
      const messageListNodeTime = messageListNode.getAttribute('timestamp');

      if (!messageListNodeTime) {
        throw new Error(
          `Child ${messageListNode.id} has no 'timestamp' attribute`
        );
      }

      if (messageListNodeTime > timestamp) {
        break;
      }

      messageListNode = messageListNode.nextSibling;
    }

    messageListElement.insertBefore(div, messageListNode);
  }

  return div;
}

// Displays a Message in the UI.
function displayMessage(id, timestamp, name, text, picUrl, imageUrl) {
  var div = document.getElementById(id) || createAndInsertMessage(id, timestamp);

  // profile picture
  if (picUrl) {
    div.querySelector('.pic').style.backgroundImage = 'url(' + addSizeToGoogleProfilePic(picUrl) + ')';
  }
  // timestamp setting
  var date = new Date(timestamp*1000);
  var time_str = ""
  var d_hour = date.getHours();
  var d_min = date.getMinutes();
  var amp = "";
  if(d_hour > 12){
      amp = "오후";
      d_hour -= 12;
  }else{
      amp = "오전";
  }
  time_str = amp + " " + d_hour.toString() + ":" + d_min.toString();

  
  // 오후 00:00분
  
  div.querySelector('.timestamp').textContent = time_str;

  div.querySelector('.name').textContent = name;
  var messageElement = div.querySelector('.message');

  if (text) { // If the message is text.
    messageElement.textContent = text;
    // Replace all line breaks by <br>.
    messageElement.innerHTML = messageElement.innerHTML.replace(/\n/g, '<br>');
  } else if (imageUrl) { // If the message is an image.
    var image = document.createElement('img');
    image.addEventListener('load', function() {
      messageListElement.scrollTop = messageListElement.scrollHeight;
    });
    image.src = imageUrl + '&' + new Date().getTime();
    messageElement.innerHTML = '';
    messageElement.appendChild(image);
  }
  // Show the card fading-in and scroll to view the new message.
  setTimeout(function() {div.classList.add('visible')}, 1);
  messageListElement.scrollTop = messageListElement.scrollHeight;
  messageInputElement.focus();
}

// Enables or disables the submit button depending on the values of the input
// fields.
function toggleButton() {
  if (messageInputElement.value) {
    submitButtonElement.removeAttribute('disabled');
  } else {
    submitButtonElement.setAttribute('disabled', 'true');
  }
}

// Checks that the Firebase SDK has been correctly setup and configured.
function checkSetup() {
  if (!window.firebase || !(firebase.app instanceof Function) || !firebase.app().options) {
    window.alert('You have not configured and imported the Firebase SDK. ' +
        'Make sure you go through the codelab setup instructions and make ' +
        'sure you are running the codelab using `firebase serve`');
  }
}

// Checks that Firebase has been imported.
checkSetup();

// Shortcuts to DOM Elements.
var messageListElement = document.getElementById('messages');
var messageFormElement = document.getElementById('message-form');
var messageInputElement = document.getElementById('message');
var submitButtonElement = document.getElementById('submit');
var imageButtonElement = document.getElementById('submitImage');
var imageFormElement = document.getElementById('image-form');
var mediaCaptureElement = document.getElementById('mediaCapture');
var userPicElement = document.getElementById('user-pic');
var userNameElement = document.getElementById('user-name');
var signInButtonElement = document.getElementById('sign-in');
var signOutButtonElement = document.getElementById('sign-out');
var signInSnackbarElement = document.getElementById('must-signin-snackbar');
var setNicknameElement = document.getElementById('clicked');

// Saves message on form submit.
messageFormElement.addEventListener('submit', onMessageFormSubmit);
signOutButtonElement.addEventListener('click', signOut);
signInButtonElement.addEventListener('click', signIn);
setNicknameElement.addEventListener('click', sendNickname);

// Toggle for the button.
messageInputElement.addEventListener('keyup', toggleButton);
messageInputElement.addEventListener('change', toggleButton);

// Events for image upload.
imageButtonElement.addEventListener('click', function(e) {
  e.preventDefault();
  mediaCaptureElement.click();
});
mediaCaptureElement.addEventListener('change', onMediaFileSelected);

// initialize Firebase
initFirebaseAuth();

// TODO: Enable Firebase Performance Monitoring.

// We load currently existing chat messages and listen to new ones.
//loadMessages();
getLoadUid();

