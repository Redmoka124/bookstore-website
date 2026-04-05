<!DOCTYPE html>
<html lang="en">

<head>
    <title>About Us</title>
    <meta charset="utf-8">
    <link rel="stylesheet" href="stylesheet.css">
    <link rel="icon" type="icon" href="Images/StorybookNookFavicon(pgn).png">
</head>

<body>
    <header>
        <nav>
            <div class="storelogo">
                <a href="index.html"> <img src="Images/OMClogo.png" alt="One more chapter logo" width="150px" height="150px"></a>
            </div>
            <ul class="navbar">
                <li><a href="index.html">Home</a></li>
                <li><a href="bookMonth.html">Book of the Month</a></li>
                <li><a href="explore.html">Explore Genres</a></li>
                <li><a href="aboutUs.html">About Us</a></li>
                <li><a href="contact.html">Contact Us</a></li>
            </ul>
        </nav>
            </header>

            <h1 class="mainheader">Contact Us!</h1>



                <fieldset id="confirmfieldset">
                  <legend>
                    Thanks for sending us a message!
                  </legend>
                  <div>
                  <label for="firstName">First Name:</label>
                  <input type="text" name="firstName" id="firstName" placeholder="First Name" value="<?php echo $_REQUEST['firstName'] ?>" disabled>
                  <span></span>
                </div>
                
        
                <div>
                  <label for="lastName">Last Name:</label>
                  <input type="text" name="lastName" id="lastName" placeholder="Last Name" value="<?php echo $_REQUEST['lastName'] ?>" disabled>
                  <span></span>
                </div>
        
                  
        
                  <div>
                  <label for="email">Email Address:</label>
                  <input type="email" name="email" id="email" placeholder="Enter email address" value="<?php echo $_REQUEST['email'] ?>" disabled>
                  <span></span>
                </div>
                
        
                  <div>
                  <label for="email2">Verify Email Address:</label>
                  <input type="email" name="email2" id="email2" placeholder="Re-enter email address" value="<?php echo $_REQUEST['email2'] ?>"disabled>
                  <span></span>
                </div>
                
        
                  <div>
                  <label for="phone">Phone Number:</label>
                  <input type="tel" name="phone" id="phone" pattern="\d{3}[\-]\d{3}[\-]\d{4}" placeholder="123-456-7890" value="<?php echo $_REQUEST['phone'] ?>" disabled>
                  <span></span>
                  <br>
                  </div>
        
        
                  <div>
                  <label for="message">Message:</label>
                  <textarea id="message" name="message" rows="7" placeholder="Type your message here..." value="<?php echo $_REQUEST['message'] ?>" disabled></textarea>
                  <span></span>
                  </div>
        
                </fieldset>
        
        
                <h2 id="confirmHeader">
            <?php
            if (isset($_REQUEST['email'])){

                $admin_email="Janedoe@gmail.com";

                $email= $_REQUEST['email'];
                $email2= $_REQUEST['email2'];
                $phone = $_REQUEST['phone'];
                $message = $_REQUEST['message'];

                $name = $_REQUEST['firstName']. " ". $_REQUEST['lastName'];

                $body = "From: ". $name . "\n";
                $body .= "Email: " . $email . "\n";
                $body .= "Phone: " . $phone . "\n";
                

                $headers = "From: " . $name . " <" . $email . "> \r\n";
                $headers .= "CC: " . $name . " <" . $email . ">";
                $headers = "Phone Number: " . $phone;
                $headers = "Message:" . $message;

                mail($admin_email,  $body, $headers);

                echo '<p style="text-align: center;"> Thank you for sending us a message, We will get back to you as soon as possible!</p>';
            }
        else{
echo '<p style="text-align: center; color:red;">There has been an error, please try again.</p>';
        }

        ?>
        </h2>












    <footer>
        <p>One More Chapter Bookstore&#169;<br>(414)643-8758<br>600 N Water St, WI, 53202 </p>
    </footer>

    <script src="jquery-3.7.0.min.js"></script>
    <script src="javascript.js"></script>

</body>



</html>