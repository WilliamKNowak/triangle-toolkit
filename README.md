# Triangle-Toolkit

triangle-toolkit [options]

Options:

    --help                                  Display help
    --find                                  Find a variable using find string
    --debug | -d                            Display debug info

    -v                                      Visualize
    --height | -h                           Height of visualization in rows
                                            default = 10s
    --char | -C                             ASCII Character used in visualization

Examples:

    $ [toolkit] -v --find "a=#:b=#" c       Find & visualize side c using Pythagorean 
                                            theorem
    $ [toolkit] --find "A=#:a=#:b=#" B      Find angle B using law of sines
    $ [toolkit] --find "a=#:b=#:C=#" c      Find side c using law of cosines
    $ [toolkit] -v "a=3:b=4:c=5"            Visualize triangle

Formatting string: 

    "[A-Ca-c]=#:[A-Ca-c]=# ..."             Note: Avoid repeating variables. Program
                                            will automatically correct to the last
                                            provided duplicate variable
                                                E.g.: "a=1:a=2" <- Output: a = 2
